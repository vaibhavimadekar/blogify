import { Footer } from "flowbite-react";

export default function FooterComp() {
  return (
    <Footer container className="border border-t-8 border-teal-500">
      <div className="w-full text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()}
        </p>
      </div>
    </Footer>
  );
}