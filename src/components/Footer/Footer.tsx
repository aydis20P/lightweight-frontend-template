import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const Footer: React.FC = () => {
    return (
        <Box component="footer" sx={{ position: 'fixed', bottom: 0, width: '100%', py: 2, textAlign: 'center', backgroundColor: 'primary.main', color: 'white' }}>
            <Typography variant="body2" component="p">
                &copy; 2026 My Project
            </Typography>
        </Box>
    );
};

export default Footer;