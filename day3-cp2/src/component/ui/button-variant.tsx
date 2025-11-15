import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition",
  {
    variants: {
      variant: {
        default: "bg-blue-600 text-white hover:bg-blue-700",
        outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);
