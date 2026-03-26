import {type RouteConfig, index, route} from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("personal-information", "./routes/personal-information.tsx"),
    route("otp", "./routes/otp.tsx")
] satisfies RouteConfig;
