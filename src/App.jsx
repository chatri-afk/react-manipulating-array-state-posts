import "./App.css";
import Posts from "./components/Posts";
import { postData } from "./raw-data/post-data";

function App () {
  return (
    // 1. เปลี่ยนเป็น .app-wrapper เพื่อดึง CSS จัดการหน้าจอหลักและหัวข้อ
    <div className="app-wrapper">
      
      {/* 2. เปลี่ยนเป็น .app-title เพื่อให้ฟอนต์ใหญ่ 60px และสีตามที่ตั้งไว้ */}
      <h1 className="app-title">
        Posts
      </h1>
      
      {/* 3. เปลี่ยนเป็น .post-list เพื่อใช้ flex-direction: column และจัดกึ่งกลาง */}
      <div className="post-list">
        {postData.map((post) => (
          <Posts key={post.id} post={post} />
        ))}
      </div>

    </div>
  );
}

export default App;
