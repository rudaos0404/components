// src/components/common/Title.tsx
import React from "react";
import styled from "styled-components";

type TitleSize = "xl" | "lg" | "md" | "sm";
type TitleAlign = "left" | "center" | "right";

interface TitleProps {
  children: React.ReactNode;
  size?: TitleSize;
  align?: TitleAlign;
}

interface StyledTitleProps {
  $size: TitleSize;
  $align: TitleAlign;
}

const sizeMap: Record<TitleSize, string> = {
  xl: "32px",
  lg: "24px",
  md: "20px",
  sm: "16px",
};

const StyledTitle = styled.h1<StyledTitleProps>`
  font-weight: 700;
  margin-bottom: 12px;
  font-size: ${({ $size }) => sizeMap[$size]};
  text-align: ${({ $align }) => $align};
`;

const Title: React.FC<TitleProps> = ({
  children,
  size = "lg",
  align = "left",
}) => {
  return (
    <StyledTitle $size={size} $align={align}>
      {children}
    </StyledTitle>
  );
};

export default Title;
