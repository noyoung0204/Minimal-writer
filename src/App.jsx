import { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const getData = async () => {
    try {
      const res = await axios.get('http://localhost:4000/posts');
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  const postData = async (e) => {
    e.preventDefault();
    if (!title || !text) return alert("내용을 입력해주세요!");
    try {
      const res = await axios.post('http://localhost:4000/posts', {
        title: title,
        content: text
      });
      setData([res.data, ...data]);
      setTitle("");
      setText("");
    } catch (err) {
      console.error(err);
    }
  };

  const deleteData = async (id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    try {
      await axios.delete(`http://localhost:4000/posts/${id}`);
      setData(data.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // 아까 만든 꼼수 버전 Update (멘탈 보존용)
  const updateData = async (post) => {
    const newTitle = prompt("수정할 제목을 입력하세요", post.title);
    const newText = prompt("수정할 내용을 입력하세요", post.content);
    if (!newTitle || !newText) return;

    try {
      const res = await axios.put(`http://localhost:4000/posts/${post.id}`, {
        title: newTitle,
        content: newText
      });
      setData(data.map(item => item.id === post.id ? res.data : item));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  if (loading) return (
    <div className="flex h-screen items-center justify-center">
      <h1 className="text-2xl font-bold animate-bounce text-blue-600">데이터 기다리는 중...</h1>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* 헤더 섹션 */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
            MY <span className="text-blue-600">CRUD</span> BOARD
          </h1>
          <p className="text-slate-500 mt-2 text-lg">간결하고 강력한 리액트 게시판</p>
        </header>

        {/* 입력 폼 섹션 */}
        <section className="bg-white rounded-2xl shadow-xl p-8 mb-10 transition-all hover:shadow-2xl">
          <form onSubmit={postData} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 ml-1">제목</label>
              <input
                type="text"
                placeholder="어떤 주제로 글을 써볼까요?"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all placeholder:text-slate-300"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 ml-1">내용</label>
              <textarea
                placeholder="당신의 생각을 자유롭게 적어보세요"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all h-32 resize-none placeholder:text-slate-300"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-blue-200 active:scale-[0.98]"
            >
              작성하기
            </button>
          </form>
        </section>

        {/* 게시글 리스트 섹션 */}
        <section className="grid gap-6">
          {data.length > 0 ? (
            data.map((post) => (
              <div key={post.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-300 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => updateData(post)}
                      className="p-2 text-slate-400 hover:text-yellow-500 hover:bg-yellow-50 rounded-lg transition-all"
                      title="수정"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteData(post.id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      title="삭제"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-50 flex items-center text-xs text-slate-400">
                  <span>No. {post.id}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-200">
              <p className="text-slate-400">등록된 게시물이 없습니다. 첫 글을 남겨주세요!</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default App;