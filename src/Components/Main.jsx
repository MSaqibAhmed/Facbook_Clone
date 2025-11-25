import React from 'react'
import { FaRegSmile, FaVideo } from 'react-icons/fa';
import { RiImageAddLine } from 'react-icons/ri';

const Main = () => {
  const stories = [
    { name: "Ismail Abdullah", img: "../../stories_1.jpg" },
    { name: "Arsalan Warsi", img: "../../profile_1.jpg" },
    { name: "Humam Gandhi", img: "../../stories_2.jpg" },
    { name: "Hassan Shah", img: "../../stories_3.jpg" }
  ];

  const post = [
    {
      profileImg: "../../profile_1.jpg",
      name: "Arsalan Warsi",
      time: "5 hrs",
      content: "Hello World!",
      postImg: "../../contact_1.jpg"
    },
    {
      profileImg: "../../contact_3.jpg",
      name: "Humam Gandhi",
      time: "2 hrs",
      content: "Mere Pass 3 Bandar Hay....",
      postImg: "../../stories_4.jpg"
    }
  ];

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-6">

      <div className="flex space-x-3 overflow-x-auto pb-2">
        <div className="flex flex-col items-center cursor-pointer">
          <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-3xl">+</span>
          </div>
          <p className="text-sm mt-1">Create a Story</p>
        </div>

        {stories.map((story, idx) => (
          <div key={idx} className="flex flex-col items-center cursor-pointer">
            <img
              src={story.img}
              alt={story.name}
              className="w-20 h-20 rounded-full object-cover"
            />
            <p className="text-sm mt-1 whitespace-nowrap">{story.name}</p>
          </div>
        ))}
      </div>

      <div className="bg-white shadow rounded-lg p-4 space-y-3">
        <input
          type="text"
          placeholder="What's on your mind, Saqib?"
          className="w-full bg-gray-100 rounded-full px-4 py-2 outline-none"
        />

        <div className="flex justify-between text-sm text-gray-600">
          <button className="flex items-center space-x-1">
            <FaVideo className="text-red-500 text-lg" />
            <span>Live</span>
          </button>

          <button className="flex items-center space-x-1">
            <RiImageAddLine className="text-green-500 text-lg" />
            <span>Photo/Video</span>
          </button>

          <button className="flex items-center space-x-1">
            <FaRegSmile className="text-yellow-500 text-lg" />
            <span>Feeling/Activity</span>
          </button>
        </div>
      </div>

      {post.map((posts) => (
        <div key={posts.name} className="bg-white shadow rounded-lg p-4 space-y-3">
          <div className="flex items-center space-x-3">
            <img
              src={posts.profileImg}
              alt={posts.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">{posts.name}</p>
              <p className="text-xs text-gray-500">{posts.time} · 🌍</p>
            </div>
          </div>

          <p>{posts.content}</p>

          {posts.postImg && (
            <img
              src={posts.postImg}
              alt="Post"
              className="w-full rounded-lg object-cover"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default Main
