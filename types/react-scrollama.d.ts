declare module "react-scrollama" {
  import { ReactNode, ComponentType } from "react";

  interface ScrollamaProps {
    offset?: number;
    onStepEnter?: (response: { data: unknown; entry: IntersectionObserverEntry }) => void;
    onStepExit?: (response: { data: unknown; entry: IntersectionObserverEntry; direction: string }) => void;
    onStepProgress?: (response: { data: unknown; progress: number }) => void;
    children: ReactNode;
  }

  interface StepProps {
    data?: unknown;
    children: ReactNode;
  }

  export const Scrollama: ComponentType<ScrollamaProps>;
  export const Step: ComponentType<StepProps>;
}
