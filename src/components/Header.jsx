import { Box, Typography, useTheme } from '@mui/material';
import React from 'react';
import { tokens } from '../theme';

const Header = ({title,subtitle}) => {
    const theme=useTheme()
    const colors=tokens(theme.palette.mode)
    return (
        <Box>
            <Typography variant='h2' color={colors.grey[100]} fontWeight="bold" sx={{mb:"5px", fontSize:{xs:"28px",sm:"32px",md:"40px"}}} >{title}</Typography>
            <Typography variant='h5' color={colors.greenAccent[400]} >{subtitle}</Typography>
        </Box>
    );
}
export default Header;