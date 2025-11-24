// src/components/layout/Header.tsx
import React from "react";
import styled from "styled-components";

const HeaderContainer = styled.header`
  width: 100%;
  border-bottom: 1px solid #e5e7eb;
  background-color: #ffffff;
`;

const Inner = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.h1`
  font-size: 18px;
  font-weight: 700;
`;

const Nav = styled.nav`
  display: flex;
  gap: 12px;
  font-size: 14px;
`;

const NavItem = styled.span`
  cursor: pointer;
`;

const Header: React.FC = () => {
  return (
    <HeaderContainer>
      <Inner>
        <Logo>FE Rookie</Logo>
        <Nav>
          <NavItem>홈</NavItem>
          <NavItem>게시글</NavItem>
          <NavItem>북마크</NavItem>
        </Nav>
      </Inner>
    </HeaderContainer>
  );
};

export default Header;
