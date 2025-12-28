import Layout from "@/components/layout";
import HomePage from "@/pages/home";
import { createBrowserRouter } from "react-router-dom";
import { AuthGuard } from "./components/auth-guard";
import { ErrorBoundary } from "./components/error-boundary";
import NotFound from "./pages/404";
import AskPage from "./pages/ask";
import BookingPage from "./pages/booking";
import CategoriesPage from "./pages/categories";
import DepartmentDetailPage from "./pages/detail/department";
import ServiceDetailPage from "./pages/detail/service";
import ExplorePage from "./pages/explore";
import FeedbackPage from "./pages/feedback";
import NewsPage from "./pages/news";
import ProfilePage from "./pages/profile";
import ScheduleDetailPage from "./pages/schedule/detail";
import ScheduleHistoryPage from "./pages/schedule/history";
import SearchResultPage from "./pages/search";
import ServicesPage from "./pages/services";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <HomePage />,
        },
        {
          path: "/search",
          element: <SearchResultPage />,
        },
        {
          path: "/categories",
          element: <CategoriesPage />,
          handle: {
            back: true,
            title: "Danh mục",
            noScroll: true,
          },
        },
        {
          path: "/explore",
          element: <ExplorePage />,
        },
        {
          path: "/services",
          element: <ServicesPage />,
          handle: {
            back: true,
            title: "Tất cả dịch vụ",
          },
        },
        {
          /**
           * Accepted params:
           * - `tab`: to change to default tab (this page has 3 tabs). For example, to visit the doctor tab, navigate to /service/1?tab=2
           * - `doctor`: to default pick a doctor. For example: /service/1?tab=2&doctor=1
           */
          path: "/service/:id",
          element: <ServiceDetailPage />,
          handle: {
            back: true,
            title: "custom",
          },
        },
        {
          /**
           * Accepted params like above
           */
          path: "/department/:id",
          element: <DepartmentDetailPage />,
          handle: {
            back: true,
            title: "custom",
          },
        },
        {
          path: "/booking/:step?",
          element: <BookingPage />,
          handle: {
            back: true,
            title: "Đặt lịch khám",
          },
        },
        {
          path: "/ask",
          element: <AskPage />,
          handle: {
            back: true,
            title: "Gửi câu hỏi",
          },
        },
        {
          path: "/feedback",
          element: <FeedbackPage />,
          handle: {
            back: true,
            title: "Gửi phản ánh",
          },
        },
        {
          path: "/schedule",
          element: <ScheduleHistoryPage />,
        },
        {
          path: "/schedule/:id",
          element: <ScheduleDetailPage />,
          handle: {
            back: true,
            title: "Chi tiết",
          },
        },
        {
          path: "/profile",
          element: <ProfilePage />,
          handle: {
            profile: true,
          },
        },
        {
          path: "/news/:id",
          element: <NewsPage />,
          handle: {
            back: true,
            title: "Tin tức",
          },
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
      ErrorBoundary,
    },
    {
      element: <AuthGuard />,
      children: [
        {
          path: "/schedule",
          element: <ScheduleHistoryPage />,
        },
        {
          path: "/schedule/:id",
          element: <ScheduleDetailPage />,
          handle: { back: true, title: "Chi tiết" },
        },
        {
          path: "/profile",
          element: <ProfilePage />,
          handle: { profile: true },
        },
      ],
    },
  ],
  { basename: getBasePath() }
);

export function getBasePath() {
  const urlParams = new URLSearchParams(window.location.search);
  const appEnv = urlParams.get("env");

  if (
    import.meta.env.PROD ||
    appEnv === "TESTING_LOCAL" ||
    appEnv === "TESTING" ||
    appEnv === "DEVELOPMENT"
  ) {
    return `/zapps/${window.APP_ID}`;
  }

  return window.BASE_PATH || "";
}

export default router;
