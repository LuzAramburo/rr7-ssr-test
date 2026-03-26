import {type RouteConfig, index, route} from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("personal-information", "./routes/personal-information.tsx"),
    route("otp", "./routes/otp.tsx"),
    route("personal-information-v2", "./routes/personal-information-v2.tsx")
] satisfies RouteConfig;
