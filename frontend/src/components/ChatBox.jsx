import { useState } from "react";

export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Привет! Я виртуальный помощник 👋" },
    { from: "bot", text: "Задай вопрос, и я попробую помочь." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage = { from: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Сообщение получено ✅" },
      ]);
    }, 600);
  };

  // --- Стили, адаптированные под светлую тему ---
  const chatboxStyle = {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    zIndex: 9999,
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
  };

  // Кнопка открытия: синий фон, светлая тень
  const openButtonStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: '#3b82f6', // theme.colors.blue[500]
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  };
  
  // Окно чата: белый фон, светлая рамка и тень
  const chatWindowStyle = {
    width: '340px',
    height: '520px',
    backgroundColor: '#ffffff',
    color: '#1f2937', // theme.colors.slate[800]
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    border: '1px solid #e5e7eb', // theme.colors.slate[200]
  };

  // Шапка: светло-серый фон, нижняя граница
  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    backgroundColor: '#f9fafb', // theme.colors.slate[50]
    borderBottom: '1px solid #e5e7eb',
  };

  // Аватар: светло-синий фон, синяя буква
  const avatarStyle = {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#dbeafe', // theme.colors.blue[100]
    color: '#3b82f6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '16px',
  };

  const messagesContainerStyle = {
    flex: '1',
    overflowY: 'auto',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  };

  const messageBubbleBaseStyle = {
    padding: '10px 14px',
    borderRadius: '18px',
    fontSize: '14px',
    maxWidth: '80%',
    lineHeight: '1.4',
  };

  // Сообщение пользователя: синий фон, белый текст
  const userMessageBubbleStyle = {
    ...messageBubbleBaseStyle,
    backgroundColor: '#3b82f6',
    color: 'white',
    borderBottomRightRadius: '4px',
    alignSelf: 'flex-end',
  };

  // Сообщение бота: светло-серый фон, темный текст
  const botMessageBubbleStyle = {
    ...messageBubbleBaseStyle,
    backgroundColor: '#e5e7eb',
    color: '#1f2937',
    borderBottomLeftRadius: '4px',
    alignSelf: 'flex-start',
  };
  
  // Область ввода: светло-серый фон, верхняя граница
  const inputAreaStyle = {
    padding: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderTop: '1px solid #e5e7eb',
    backgroundColor: '#f9fafb',
  };

  const inputWrapperStyle = {
    flex: '1',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#f3f4f6', // theme.colors.slate[100]
    borderRadius: '20px',
    padding: '8px 14px',
  };

  // Поле ввода: темный текст
  const inputStyle = {
    flex: '1',
    backgroundColor: 'transparent',
    outline: 'none',
    fontSize: '14px',
    color: '#1f2937',
    border: 'none',
  };
  
  // Кнопка отправки: синий фон
  const sendButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  };

  return (
    <div style={chatboxStyle}>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={openButtonStyle}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(59, 130, 246, 0.5)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.4)';
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white" viewBox="0 0 16 16">
            <path d="M2.678 11.894a1 1 0 0 1 .287.801 10.97 10.97 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8.06 8.06 0 0 0 8 14c3.996 0 7-2.504 7-5.5S11.996 3 8 3 1 5.504 1 8.5c0 1.578.529 2.996 1.401 4.093a1 1 0 0 1 .277.801z"/>
          </svg>
        </button>
      )}

      {isOpen && (
        <div style={chatWindowStyle}>
          <div style={headerStyle}>
            <div style={avatarStyle}>B</div>
            <div style={{ flex: '1' }}>
              <p style={{ fontSize: '15px', fontWeight: '600', color: '#1f2937' }}>Поддержка</p>
              <p style={{ fontSize: '12px', color: '#6b7280' }}>в сети</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ color: '#9ca3af', background: 'none', border: 'none', cursor: 'pointer', fontSize: '24px', lineHeight: 1 }}
            >
              ×
            </button>
          </div>
          <div style={messagesContainerStyle}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={msg.from === 'user' ? userMessageBubbleStyle : botMessageBubbleStyle}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div style={inputAreaStyle}>
            <div style={inputWrapperStyle}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                style={inputStyle}
                placeholder="Напишите сообщение..."
              />
            </div>
            <button
              onClick={handleSend}
              style={sendButtonStyle}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2563eb'} // theme.colors.blue[600]
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576 6.636 10.07Zm6.787-8.201L1.591 6.602l4.339 2.76 7.494-7.493Z"/>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}