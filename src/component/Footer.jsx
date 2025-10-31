import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-zinc-200 py-20">
      <div className="flex flex-wrap gap-y-10 max-w-[1400px] px-10 mx-auto">
        <div className="flex-1 basis-[300px]">
          <a href="#" className="text-3xl font-bold">
            Gr<span className="text-orange-500">o</span>cify
          </a>

          <p className="text-zinc-600 mt-6 max-w-[350px]">
            Bread for a heigh content of benificial substance. Our products are
            all fresh and healthy.
          </p>

          <p className="text-zinc-800 mt-6">2025 &copy; All Right Reserved</p>
        </div>

        <ul className="flex-1">
            <li>
                <h5 className="text-zinc-800 text-2xl font-bold">Compeny</h5>
            </li>

            <li className="mt-6">
                <a href="#" className="text-zinc-800 hover:text-orange-500">About</a>
            </li>
             
            <li className="mt-6">
                <a href="#" className="text-zinc-800 hover:text-orange-500">FAQ</a>
            </li>
        </ul>

        <ul className="flex-1">
            <li>
                <h5 className="text-zinc-800 text-2xl font-bold">Support</h5>
            </li>

            <li className="mt-6">
                <a href="#" className="text-zinc-800 hover:text-orange-500">Support Center</a>
            </li>
             
            <li className="mt-6">
                <a href="#" className="text-zinc-800 hover:text-orange-500">Feedback</a>
            </li>

            <li className="mt-6">
                <a href="#" className="text-zinc-800 hover:text-orange-500">Contect Us</a>
            </li>
        </ul>

        <div className="flex-1">
            <h5 className="text-zinc-800 text-2xl font-bold">Stay Conected</h5>

            <p className="mt-6 text-zinc-600">
                Questions or Feedbacks? <br />
                We'd love to hear from you.
            </p>

            <div className="flex bg-white p-1 rounded-lg mt-6 ">
                <input type="Email" name="Email" id="Email" autoComplete="off" placeholder="Email Address" className="h-[5vh] pl-4 flex-1 focus:outline-none"/>
                <button className="bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer"><MdKeyboardArrowRight /></button>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
