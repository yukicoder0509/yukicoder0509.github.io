import {
    RouterProvider,
    Route,
    createBrowserRouter,
    createRoutesFromElements,
    Navigate,
} from "react-router-dom";
import Homepage from "./pages/Homepage";
import Calendar from "./pages/Calendar.tsx";
import { Layout } from "./components/AppShell/Layout.tsx";
import Experience from "./pages/Experience.tsx";
import Projects from "./pages/Projects.tsx";
import ProjectDetail from "./pages/ProjectDetail.tsx";
import Talks from "./pages/Talks.tsx";
import TalkDetail from "./pages/TalkDetail.tsx";

export default function App() {
    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path="/" element={<Layout />}>
                <Route index element={<Homepage />} />
                <Route path="/projects" element={<Projects />} />
                <Route
                    path="/projects/:projectId"
                    element={<ProjectDetail />}
                />
                <Route path="/talks" element={<Talks />} />
                <Route path="/talks/:talkId" element={<TalkDetail />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="*" element={<Navigate to="/" />} />
            </Route>,
        ),
    );
    return <RouterProvider router={router} />;
}
