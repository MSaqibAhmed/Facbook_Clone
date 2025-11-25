import React from 'react'

const LeftSide = () => {
  const menuItems = [
    { name: "Friends", img: "../../friends.png" },
    { name: "MarketPlace", img: "../../marketplace.png" },
    { name: "Events", img: "../../events.png" },
    { name: "Memories", img: "../../memories.png" },
    { name: "Gaming", img: "../../gaming_video.png" },
  ]

  const Shortcuts = [
    { name: "Figma King", img: "../../group_1.jpg" },
    { name: "ChaCha Java", img: "../../group_2.png" },
    { name: "Ghandi Jee k Bandar", img: "../../groups.jpg" },
    { name: "Travel Kro", img: "../../contact_1.jpg" }

  ]
  return (
    <div className="w-72 p-4 bg-gray-100 rounded-lg space-y-6">
      <div className="flex items-center gap-3">
        <img
          src="../../profile.JPG"
          alt="Profile"
          className="w-10 h-10 rounded-full"
        />
        <span className="font-semibold">Saqib Ahmed</span>
      </div>

      <div className="space-y-3">
        {menuItems.map((menu) => (
          <div key={menu.name} className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 p-2 rounded-md">
            <img src={menu.img} alt={menu.name} className="w-6 h-6" />
            <span>{menu.name}</span>
          </div>
        ))}

        <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 p-2 rounded-md">
          <span className="font-bold">See More</span>
        </div>
      </div>
      <div>
        <h3 className="text-gray-500 text-sm mb-2">Shortcuts</h3>
        <div className="space-y-3">
          {Shortcuts.map((shortcut) => (
            <div key={shortcut.name} className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 p-2 rounded-md">
              <img src={shortcut.img} alt={shortcut.name} className="w-6 h-6 rounded-md" />
              <span>{shortcut.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LeftSide
