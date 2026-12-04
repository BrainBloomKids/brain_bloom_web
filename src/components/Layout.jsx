import { Outlet } from 'react-router-dom';
import Header from './Header';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">

      <Header />

      <main className="flex-grow bg-ivory-200 dark:bg-gray-900 flex flex-col">
        <div className="flex-1 mx-auto w-full pt-5 md:pt-7 bg-ivory-500 dark:bg-gray-800">
          <Outlet />
        </div>
      </main>

      <footer className="bg-purple-100 dark:bg-gray-900 dark:text-gray-400 text-center p-4 text-sm">
        © {new Date().getFullYear()} BrainBloomKids
      </footer>

    </div>
  );
};


export default Layout;
