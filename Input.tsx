// src/components/common/Input.tsx
import React from "react";
import styled from "styled-components";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

interface StyledInputProps {
  $hasError: boolean;
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
`;

const StyledInput = styled.input<StyledInputProps>`
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid ${({ $hasError }) => ($hasError ? "#dc2626" : "#d1d5db")};
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: ${({ $hasError }) => ($hasError ? "#dc2626" : "#2563eb")};
    box-shadow: 0 0 0 1px
      ${({ $hasError }) => ($hasError ? "rgba(220,38,38,0.3)" : "rgba(37,99,235,0.3)")};
  }
`;

const ErrorText = styled.p`
  font-size: 12px;
  color: #dc2626;
`;

const Input: React.FC<InputProps> = ({ label, error, id, ...rest }) => {
  const inputId = id || (label ? `input-${label}` : undefined);

  return (
    <Wrapper>
      {label && <Label htmlFor={inputId}>{label}</Label>}
      <StyledInput id={inputId} $hasError={Boolean(error)} {...rest} />
      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  );
};

export default Input;
