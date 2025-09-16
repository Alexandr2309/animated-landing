import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: `@use "/src/shared/styles/app.scss" as *;`,
  },
};

export default nextConfig;
