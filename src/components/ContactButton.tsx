import React from 'react';

const ContactButton: React.FC = () => {
  const handleClick = () => {
    const event = new CustomEvent('open-contact-panel');
    window.dispatchEvent(event);

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0px_6px_20px_rgba(181,1,167,0.4)]"
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid white',
        outlineOffset: '-3px',
        borderRadius: '9999px',
        padding: '18px 48px',
        color: '#FFFFFF',
        fontWeight: 600,
        fontSize: 'clamp(0.85rem, 1.1vw, 1.05rem)',
        textTransform: 'uppercase',
        letterSpacing: '0.2em',
        border: 'none',
      }}
    >
      Contact Me
    </button>
  );
};

export default ContactButton;
