// popup.context.tsx
import React, { createContext, useContext, useState } from "react";
import styled from "./popup.module.css";
import { createPortal } from "react-dom";

const PopupContext = createContext<{
  isOpen: boolean;
  open: (content: React.ReactNode) => void;
  close: () => void;
  content: React.ReactNode;
}>({
  isOpen: false,
  open: () => {},
  close: () => {},
  content: null,
});

export const usePopup = () => useContext(PopupContext);

export const PopupProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState<React.ReactNode>(null);

  const open = (popupContent: React.ReactNode) => {
    setContent(popupContent);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  return (
    <PopupContext.Provider value={{ isOpen, open, close, content }}>
      {children}
      {isOpen &&
        createPortal(
          <>
            <div className={styled.backdrop} onClick={close} />
            <div className={styled.popup}>
              <button className={styled.close} onClick={close}>×</button>
              {content}
            </div>
          </>,
          document.body
        )
      }
    </PopupContext.Provider>
  );
};
