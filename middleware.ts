import { withAuth } from "next-auth/middleware";

// Экспортируем middleware с базовой конфигурацией
export default withAuth({
  pages: {
    signIn: '/auth/signin',
  },
});

// Защищаем только определенные маршруты
export const config = {
  matcher: [
    '/profile/:path*',
    '/cart/:path*',
    '/orders/:path*',
    '/wishlist/:path*',
  ],
}; 