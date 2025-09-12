import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button,
  Tooltip,
  alpha,
  useTheme,
  Theme,
} from '@mui/material';
import {
  styled,
  tableCellClasses,
  tableRowClasses,
} from '@mui/material';
import { DataTableProps } from '../types/utils';

// Styled components with proper theme typing
const StyledTableContainer = styled(TableContainer)(({ theme }: { theme: Theme }) => ({
  borderRadius: theme.spacing(1),
  boxShadow: theme.shadows[2],
  '&::-webkit-scrollbar': {
    width: 8,
    height: 8,
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: alpha(theme.palette.grey[300], 0.3),
    borderRadius: 4,
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: alpha(theme.palette.primary.main, 0.5),
    borderRadius: 4,
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.7),
    },
  },
}));

const StyledTable = styled(Table)(({ theme }: { theme: Theme }) => ({
  minWidth: 650,
  '& .MuiTableHead-root': {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
  },
}));

const StyledTableHeadCell = styled(TableCell)(({ theme }: { theme: Theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontWeight: 600,
    fontSize: '0.875rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    borderBottom: `2px solid ${theme.palette.primary.dark}`,
    '&:first-of-type': {
      borderTopLeftRadius: theme.spacing(1),
    },
    '&:last-of-type': {
      borderTopRightRadius: theme.spacing(1),
    },
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }: { theme: Theme }) => ({
  [`&.${tableRowClasses.root}`]: {
    '&:nth-of-type(even)': {
      backgroundColor: alpha(theme.palette.grey[50], 0.5),
    },
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.08),
      cursor: 'pointer',
    },
    '&:last-child td': {
      borderBottom: 0,
    },
  },
}));

const StyledTableCell = styled(TableCell)(({ theme }: { theme: Theme }) => ({
  [`&.${tableCellClasses.body}`]: {
    fontSize: '0.875rem',
    padding: theme.spacing(1.5, 2),
    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  },
}));

const LoadingContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
}));

const EmptyStateContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(6),
  color: theme.palette.text.secondary,
}));

const ActionsContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: 'flex',
  gap: theme.spacing(1),
  justifyContent: 'flex-end',
  alignItems: 'center',
}));

// Generic DataTable component
function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  loading = false,
  error = null,
  emptyMessage = 'No data available',
  searchText = '',
  actions = [],
  onRowClick,
  hover = true,
  striped = true,
  size = 'medium',
  stickyHeader = false,
  maxHeight,
}: DataTableProps<T>): React.JSX.Element {
  const theme = useTheme();

  if (loading) {
    return (
      <StyledTableContainer>
        <LoadingContainer>
          <CircularProgress size={40} />
          <Typography variant="h6" color="text.secondary">
            Loading data...
          </Typography>
        </LoadingContainer>
      </StyledTableContainer>
    );
  }

  if (error) {
    return (
      <StyledTableContainer>
        <Box p={3}>
          <Alert severity="error" variant="outlined">
            {error}
          </Alert>
        </Box>
      </StyledTableContainer>
    );
  }

  if (!data || data.length === 0) {
    return (
      <StyledTableContainer>
        <EmptyStateContainer>
          <Typography variant="h6" gutterBottom>
            {searchText ? 'No results found' : emptyMessage}
          </Typography>
          {searchText && (
            <Typography variant="body2" color="text.secondary">
              Try adjusting your search criteria
            </Typography>
          )}
        </EmptyStateContainer>
      </StyledTableContainer>
    );
  }

  return (
    <StyledTableContainer 
      sx={{ 
        maxHeight: maxHeight || 'calc(100vh - 200px)',
        ...(stickyHeader && { position: 'sticky', top: 0 })
      }}
    >
      <StyledTable 
        size={size}
        stickyHeader={stickyHeader}
        aria-label="data table"
      >
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <StyledTableHeadCell
                key={String(column.key)}
                align={column.align || 'left'}
                sx={{ width: column.width }}
              >
                {column.label}
              </StyledTableHeadCell>
            ))}
            {actions.length > 0 && (
              <StyledTableHeadCell align="right">
                Actions
              </StyledTableHeadCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => (
            <StyledTableRow
              key={index}
              hover={hover}
              onClick={() => onRowClick?.(row)}
              sx={{
                ...(striped && {
                  '&:nth-of-type(even)': {
                    backgroundColor: alpha(theme.palette.grey[50], 0.5),
                  },
                }),
              }}
            >
              {columns.map((column) => (
                <StyledTableCell
                  key={String(column.key)}
                  align={column.align || 'left'}
                >
                  {column.render
                    ? column.render(row[column.key], row)
                    : String(row[column.key] || '-')}
                </StyledTableCell>
              ))}
              {actions.length > 0 && (
                <StyledTableCell align="right">
                  <ActionsContainer>
                    {actions.map((action, actionIndex) => (
                      <Tooltip key={actionIndex} title={action.label}>
                        <span>
                          <Button
                            size="small"
                            variant={action.variant || 'text'}
                            color={action.color || 'primary'}
                            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                              e.stopPropagation();
                              action.onClick(row);
                            }}
                            disabled={action.disabled?.(row) || false}
                          >
                            {action.label}
                          </Button>
                        </span>
                      </Tooltip>
                    ))}
                  </ActionsContainer>
                </StyledTableCell>
              )}
            </StyledTableRow>
          ))}
        </TableBody>
      </StyledTable>
    </StyledTableContainer>
  );
}

export default DataTable;
