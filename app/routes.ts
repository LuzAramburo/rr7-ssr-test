import {type RouteConfig, route} from "@react-router/dev/routes";

export default [
    route("/", "routes/home.tsx", [
        route("flow/personal-information", "./routes/personal-information.tsx"),
        route("flow/otp", "./routes/otp.tsx"),
    ]),
    route("personal-information-v2", "./routes/personal-information-v2.tsx"),
] satisfies RouteConfig;
