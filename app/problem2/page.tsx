import LoginForm from "@/components/LoginForm";
import Menu from "@/components/Menu";
export default function Login() {
  return (
    <>
      <Menu />
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Trang đăng nhập</h1>
      <LoginForm />
    </div>
    </>
  );
}