import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer(
  (process.env.REMOTION_GL as "swangle" | "swiftshader" | "angle" | "egl" | "vulkan") || "swangle"
);
