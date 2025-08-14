import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { CounterContext } from "../../Components/Context/FirstContext";

export default function Hero() {

  let [postList, setPostlist] = useState([]);

  useEffect(() => {
    getAllPosts();
  }, []);

  async function getAllPosts() {
    let res = await axios.get(
      "https://linked-posts.routemisr.com/posts?limit=50",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    if (res.data.message == "success") {
      console.log(res.data.posts);
    }
    setPostlist(res.data.posts);
  }

  return (
    <div className=" w-3/7 mx-auto my-3 ">
      {postList.map((post) => {
        let {
          _id,
          image,
          body,
          user: { name, photo },
          createdAt,
        } = post;
        return (
          <div key={_id} className="card  bg-white rounded-2xl my-5">
            <div className="card-avatar flex items-center gap-4 bg-white rounded">
              <img
                className="w-10 h-10 rounded-full"
                src={photo}
                alt="Profile"
              />
              <div className="font-medium dark:text-white">
                <div>
                  {name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {createdAt}
                </div>
              </div>
            </div>
            <p>{body}</p>
            <img src={image} alt="" />

            <div className="card-footer">
              <div className="flex justify-between p-3">
                <h3>Comments 1100</h3>
                <p>Comments detalis</p>
              </div>

              <div className="comments p-2">
                <div className="card-avatar flex items-center gap-4 p-1 bg-gray-300 rounded">
                  <img
                    className="w-10 h-10 rounded-full"
                    src={photo}
                    alt="Profile"
                  />
                  <div className="font-medium dark:text-white">
                    <div>{name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {createdAt}
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="comment p-2">comment is here</h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}
