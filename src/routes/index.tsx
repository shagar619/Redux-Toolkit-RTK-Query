import App from "@/App";
import Task from "@/pages/Task";
import { createBrowserRouter } from "react-router";


const router = createBrowserRouter([
     {
          path: "/",
          Component: App,
          children: [
               {
                    path: "task",
                    Component: Task
               }
          ]
     }
]);

export default router;