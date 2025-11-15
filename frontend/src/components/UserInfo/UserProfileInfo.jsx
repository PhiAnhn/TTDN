// import React from "react";

// const UserProfileInfo = ({user, posts, profileId, setShowEdit}) => {
//     return (
//         <div className="relative py-4 px-6 md:px-8 bg-white">
//             <div>
//                 <div>
//                     <img src={user.profile_picture} alt="" className="" />
//                 </div>

//                 <div className="">
//                     <div>
//                         <div>
//                             <div>
//                                 <h1>{user.name}</h1>
//                             </div>
//                             <p>{user.name ?  `@${user.name}` : `Add a username`}</p>
//                         </div>
//                         {!profileId && 
//                             <button onClick={() => setShowEdit(true)}>
//                                 <PenBox className />
//                                 Edit
//                             </button>}
//                     </div>
//                     <p className="">{user.bio}</p>

//                     <div className="">
//                         <span>
//                             <MapPin className />
//                             {user.location ? user.location : 'Add location'}
//                         </span>
//                         <span>
//                             <Calendar className />
//                             Joined <span className="">{moment(user.createAt).fromNow()}</span>
//                         </span>
//                     </div>

//                     <div className="">
//                         <span className="">{posts.length}</span>
//                         <span className="">Post</span>
//                     </div>
//                     <div className="">
//                         <span className="">{user.followers.length}</span>
//                         <span className="">Followers</span>
//                     </div>
//                     <div className="">
//                         <span className="">{user.following.length}</span>
//                         <span className="">Following</span>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default UserProfileInfo