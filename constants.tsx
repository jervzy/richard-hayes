
import React from 'react';

export const COLORS = {
  primary: '#4d4d4d',
  secondary: '#FFFFFF',
};

// Helper to get direct image links from Google Drive IDs
const gImg = (id: string) => `https://lh3.googleusercontent.com/d/${id}`;

export const IMAGES = {
  // Logo from Google Drive
  logo: gImg('1AgqvF0h0k6BCrhhwYYLB4tCmODNZlbbT'), 
  
  // Hero: Updated with new direct link ID
  hero: gImg('1HchvKKQoHPwdSZLUdq_2IREegdm3DcK-'),
  
  // Specialist Services (Mapped to high-skill specific projects)
  spraying: gImg('1PAFiCeIqFDoZfH7BBdW2_24IZp781MPz'), 
  wallpaper: gImg('1jlzZcU3JBQjLYLlrAz8ZRIyWD9RLxF0M'), // Lemon-patterned ceiling
  exterior: gImg('1OpYCEljy5nKuS6YvtOWwBoxQ-fKCPi78'), // Exterior Restoration visual
  
  // Quality standard image (Dustless sanding / Site setup)
  rhStandard: gImg('1MI3oEmS1RSo5XFww8bVlM2akSALqD0Uv'),
  
  // Additional Gallery Images
  gallery: [
    { url: gImg('1jsnWRM3f4msCOE1gcoXhfprSdCMial2f'), title: 'Exterior Finishing' },
    { url: gImg('1_XTSXOJ-oR3_yZwwEC6kESuGE0GPWO6e'), title: 'Interior Transformation' },
    { url: gImg('1ogNfDmZ5iE4VOpqAHtKrCyYlpuqstziF'), title: 'Feature Wall Detail' },
    { url: gImg('1I_-eVpVkHOknMGhmeLlinzTGoaJIGv2L'), title: 'Ceiling Finishes' },
    { url: gImg('1QyXFZWBgtaSpkQ2y_2_JjzsqRiH7tnq7'), title: 'Trim & Woodwork' },
    { url: gImg('1ZCfjVD99T57WgH0FyQQaWVzdGyjXsPlH'), title: 'Fine Spraying' },
    { url: gImg('1coJSHFSS9Q3YIBP8RnTXrzraTCEWO9bs'), title: 'Staircase Spraying' },
    { url: gImg('1Sx7txY65C6nX5el48_SKlGk4LohnXmX1'), title: 'Luxury Wallpaper' },
    { url: gImg('1QCsWw73oh1RiQdTpQ3dgDjmyS3iv7Q8b'), title: 'Refurbished Cabinetry' }
  ]
};

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/rhayesdecorating',
  facebook: 'https://facebook.com/rhayesdecorating'
};
