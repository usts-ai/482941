import React, { forwardRef, createElement } from 'react';

const clean = (props: Record<string, unknown>) => {
  const {
    whileHover: _a,
    whileTap: _b,
    initial: _c,
    animate: _d,
    exit: _e,
    variants: _f,
    transition: _g,
    viewport: _h,
    whileInView: _i,
    ...rest
  } = props;
  return rest;
};

const make = (tag: string) =>
  forwardRef<HTMLElement, React.PropsWithChildren<Record<string, unknown>>>(
    (props, ref) => {
      const { children, ...raw } = props;
      return createElement(
        tag,
        { ...clean(raw as Record<string, unknown>), ref } as React.Attributes,
        children as React.ReactNode
      );
    }
  );

export const motion = {
  header: make('header'),
  div: make('div'),
  section: make('section'),
  a: make('a'),
  button: make('button'),
  span: make('span'),
  img: make('img'),
  article: make('article'),
  h1: make('h1'),
  h2: make('h2'),
  p: make('p'),
};

export function AnimatePresence({ children }: { children?: React.ReactNode }) {
  return createElement(React.Fragment, null, children);
}

export function useReducedMotion() {
  return true;
}

export function useScroll() {
  return { scrollYProgress: { on: () => () => {} } };
}

export function useTransform(
  _p: unknown,
  _in: number[],
  out: number[]
) {
  return out[0] ?? 0;
}
