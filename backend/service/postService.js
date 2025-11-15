import pool from '../config/db.js';

const getAllPosts = async (currentUserId = null) => {
  const query = `
    SELECT 
      p.id,
      p.content,
      p.created_at,
      u.id AS user_id,
      u.name AS user_name,
      u.username,
      u.profile_picture,
      COALESCE(json_agg(pi.image_url) FILTER (WHERE pi.image_url IS NOT NULL), '[]') AS image_urls,
      COALESCE(l.like_count, 0) AS like_count,
      CASE WHEN ul.user_id IS NOT NULL THEN true ELSE false END AS is_liked
    FROM posts p
    JOIN users u ON p.user_id = u.id
    LEFT JOIN post_images pi ON p.id = pi.post_id
    LEFT JOIN (
      SELECT post_id, COUNT(*) AS like_count
      FROM likes GROUP BY post_id
    ) l ON p.id = l.post_id
    LEFT JOIN likes ul ON p.id = ul.post_id AND ul.user_id = $1
    GROUP BY p.id, u.id, l.like_count, ul.user_id
    ORDER BY p.created_at DESC
  `;

  const result = await pool.query(query, [currentUserId]);
  return result.rows;
};

export const fetchPosts = async (userId = null) => {
  try {
    const rawPosts = await getAllPosts(userId);
    const BASE_URL = "http://localhost:5000";

    return rawPosts.map(post => ({
      id: post.id,
      content: post.content,
      created_at: post.created_at,
      user: {
        id: post.user_id,
        name: post.user_name,
        username: post.username,
        profile_picture: post.profile_picture?.startsWith('http') 
          ? post.profile_picture 
          : (post.profile_picture ? `${BASE_URL}${post.profile_picture}` : null),
      },
      image_urls: Array.isArray(post.image_urls)
        ? post.image_urls.map(url => 
            url.startsWith('http') ? url : `${BASE_URL}${url}`
          )
        : [],
      like_count: parseInt(post.like_count),
      is_liked: post.is_liked
    }));
  } catch (error) {
    throw new Error("Không thể lấy bài viết: " + error.message);
  }
};

// TẠO BÀI VIẾT MỚI
export const createPost = async (userId, content, imageUrls = []) => {
  try {
    // Tạo bài viết
    const postResult = await pool.query(
      'INSERT INTO posts (user_id, content) VALUES ($1, $2) RETURNING id',
      [userId, content]
    );

    const postId = postResult.rows[0].id;

    // Lưu ảnh vào post_images
    if (imageUrls.length > 0) {
      const imageInsertQuery = `
        INSERT INTO post_images (post_id, image_url) VALUES ${imageUrls.map((_, i) => `($1, $${i + 2})`).join(', ')}
      `;
      const values = [postId, ...imageUrls];
      await pool.query(imageInsertQuery, values);
    }

    // Trả về post mới
    const newPost = await fetchPosts(userId).then(posts => posts.find(p => p.id === postId));
    return newPost;
  } catch (error) {
    throw new Error("Không thể tạo bài viết: " + error.message);
  }
};

export const getPostsByUserId = async (userId, currentUserId = null) => {
  try {
    const query = `
      SELECT 
        p.id,
        p.content,
        p.created_at,
        u.id AS user_id,
        u.name AS user_name,
        u.username,
        u.profile_picture,
        COALESCE(json_agg(pi.image_url) FILTER (WHERE pi.image_url IS NOT NULL), '[]') AS image_urls,
        COALESCE(l.like_count, 0) AS like_count,
        CASE WHEN ul.user_id IS NOT NULL THEN true ELSE false END AS is_liked
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN post_images pi ON p.id = pi.post_id
      LEFT JOIN (
        SELECT post_id, COUNT(*) AS like_count
        FROM likes GROUP BY post_id
      ) l ON p.id = l.post_id
      LEFT JOIN likes ul ON p.id = ul.post_id AND ul.user_id = $1
      WHERE p.user_id = $2
      GROUP BY p.id, u.id, l.like_count, ul.user_id
      ORDER BY p.created_at DESC
    `;

    const result = await pool.query(query, [currentUserId, userId]);
    const BASE_URL = "http://localhost:5000";

    return result.rows.map(post => ({
      id: post.id,
      content: post.content,
      created_at: post.created_at,
      user: {
        id: post.user_id,
        name: post.user_name,
        username: post.username,
        profile_picture: post.profile_picture?.startsWith('http') 
          ? post.profile_picture 
          : (post.profile_picture ? `${BASE_URL}${post.profile_picture}` : null),
      },
      image_urls: Array.isArray(post.image_urls)
        ? post.image_urls.map(url => 
            url.startsWith('http') ? url : `${BASE_URL}${url}`
          )
        : [],
      like_count: parseInt(post.like_count),
      is_liked: post.is_liked
    }));
  } catch (error) {
    console.error("Lỗi trong getPostsByUserId:", error); // IN RA ĐỂ DEBUG
    throw new Error("Không thể lấy bài viết: " + error.message);
  }
};