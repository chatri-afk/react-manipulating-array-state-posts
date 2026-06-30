import React, { useState } from 'react';

function Posts({ post }) {
  // 💡 เอาค่า likes ที่ส่งมาจากพร็อพมาตั้งเป็นค่าเริ่มต้นใน State ของตัวเอง
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setLikes(prev => prev + 1);
  };

  const handleDislike = () => {
    setLikes(prev => (prev > 0 ? prev - 1 : 0));
  };

  return (
    // เปลี่ยนเป็น .post-item เพื่อให้ตรงกับ CSS หลัก
    <div className="post-item">
      
      {/* ส่วนหัว: Title และ Likes (ตรงกับ .post-header) */}
      <div className="post-header">
        <h2 className="app-title">
          {post.title}
        </h2>
        <div>
          Likes: <span>{likes}</span>
        </div>
      </div>
      
      {/* ส่วนเนื้อหา (ตรงกับ .post-content) */}
      <div className="post-content">
        <p>{post.content}</p>
      </div>
      
      {/* ปุ่ม Action (ตรงกับ .post-actions และ .like-button) */}
      <div className="post-actions">
        <button 
          onClick={handleLike}
          className="like-button"
        >
          Like
        </button>
        <button 
          onClick={handleDislike}
        >
          Dislike
        </button>
      </div>

    </div>
  );
}

export default Posts;
