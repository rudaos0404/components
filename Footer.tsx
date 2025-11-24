// src/components/layout/Footer.tsx
import React from "react";
import styled from "styled-components";

const FooterContainer = styled.footer`
  width: 100%;
  border-top: 1px solid #e5e7eb;
  background-color: #f9fafb;
`;

const Inner = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 10px 16px;
  font-size: 12px;
  color: #6b7280;
  text-align: center;
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <Inner>© {new Date().getFullYear()} FE Rookie</Inner>
    </FooterContainer>
  );
};

export default Footer;
