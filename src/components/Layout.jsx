import { Outlet } from 'react-router-dom';
import Header from './Header';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">

      <Header />

      <main className="flex-grow bg-ivory-200 flex flex-col">
        <div className="flex-1 mx-auto w-full pt-5 md:pt-7 bg-purple-200">
          <Outlet />
        </div>
      </main>

      <footer className="bg-purple-100 text-center p-4 text-sm">
        © {new Date().getFullYear()} BrainBloomKids
      </footer>

    </div>
  );
};


export default Layout;
