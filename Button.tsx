// src/components/common/Button.tsx
import React from "react";
import styled, { css } from "styled-components";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonStyleProps {
  $variant: ButtonVariant;
  $size: ButtonSize;
  $fullWidth?: boolean;
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const sizeStyles: Record<ButtonSize, ReturnType<typeof css>> = {
  sm: css`
    padding: 6px 12px;
    font-size: 14px;
  `,
  md: css`
    padding: 8px 16px;
    font-size: 15px;
  `,
  lg: css`
    padding: 10px 20px;
    font-size: 16px;
  `,
};

const variantStyles: Record<ButtonVariant, ReturnType<typeof css>> = {
  primary: css`
    background-color: #2563eb;
    color: #ffffff;
    border: 1px solid #2563eb;

    &:hover:not(:disabled) {
      background-color: #1d4ed8;
      border-color: #1d4ed8;
    }
  `,
  secondary: css`
    background-color: #e5e7eb;
    color: #111827;
    border: 1px solid #d1d5db;

    &:hover:not(:disabled) {
      background-color: #d1d5db;
    }
  `,
  outline: css`
    background-color: transparent;
    color: #2563eb;
    border: 1px solid #2563eb;

    &:hover:not(:disabled) {
      background-color: rgba(37, 99, 235, 0.06);
    }
  `,
};

const StyledButton = styled.button<ButtonStyleProps>`
  border-radius: 9999px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease,
    transform 0.05s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({ $fullWidth }) => $fullWidth && "width: 100%;"}

  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}

  &:active:not(:disabled) {
    transform: translateY(1px);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth,
  ...rest
}) => {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      {...rest}
    >
      {children}
    </StyledButton>
  );
};

export default Button;
