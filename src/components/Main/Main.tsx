import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const Main: React.FC = () => {
    const [count, setCount] = useState(0);

    return (
        <Container maxWidth="sm" component="main" sx={{ textAlign: 'center', mt: 4 }}>
            <Typography variant="h4" component="h2" gutterBottom>
                Welcome to the Main Content
            </Typography>
            <Button variant="contained" color="primary" onClick={() => setCount(count + 1)}>
                Click Me: {count}
            </Button>
        </Container>
    );
};

export default Main;  