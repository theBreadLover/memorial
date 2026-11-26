import Home from "./pages/Home.tsx";
import Messages from "./pages/Messages.tsx";
import Gallery from "./pages/Gallery.tsx";
import Admin from "./pages/Admin.tsx";
import { Routes, Route, HashRouter } from "react-router-dom";

function MainSite() {
  return (
    <>
      <Home />
      <Messages />
      <Gallery />
      <footer
        className=" text-center text-slate-600 mt-10"
        role="contentinfo"
        aria-label="Footer note"
      >
        <p> Forever in our hearts.</p>
      </footer>
    </>
  );
}


export default function App () {
  return (
    <HashRouter>
      <main
        className="memorial-container"
        role="main"
        aria-labelledby="memorial-title"
      >
        <Routes>
          <Route path="/" element={<MainSite />} />
          <Route path="/>admin" element={<Admin />} />
        </Routes>
      </main>
    </HashRouter>
  )
}
