import {type RouteConfig, route} from "@react-router/dev/routes";

export default [
    route("/", "routes/home.tsx", [
        route("flow/personal-information", "./routes/personal-information.tsx"),
        route("flow/personal-information-v2", "./routes/personal-information-v2.tsx"),
        route("flow/otp", "./routes/otp.tsx"),
    ]),
    route("dashboard", "./routes/dashboard.tsx", [
        route("details", "./routes/dashboard/details.tsx"),
    ]),
] satisfies RouteConfig;
