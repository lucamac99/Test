import {
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  Paper,
  Container,
  Theme,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { SearchablePageProps } from '../types/utils';
import DataTable from './DataTable';

// Styled components with proper theme typing
const PageContainer = styled(Container)(({ theme }: { theme: Theme }) => ({
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2),
}));

const PageHeader = styled(Box)(({ theme }: { theme: Theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(2),
  padding: theme.spacing(1.5),
  borderRadius: theme.spacing(1),
  boxShadow: theme.shadows[1],
}));

const PageTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  fontWeight: 600,
  color: theme.palette.primary.main,
  marginBottom: theme.spacing(1),
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
}));

const SearchContainer = styled(Paper)(({ theme }: { theme: Theme }) => ({
  padding: theme.spacing(1.5),
  boxShadow: theme.shadows[2],
  borderRadius: theme.spacing(1),
  backgroundColor: theme.palette.background.paper,
}));

const SearchRow = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  flexWrap: 'nowrap',
}));

const StyledTextField = styled(TextField)(({ theme }: { theme: Theme }) => ({
  minWidth: 300,
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(1),
    backgroundColor: theme.palette.background.default,
    '&:hover': {
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.primary.main,
      },
    },
    '&.Mui-focused': {
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: 2,
      },
    },
  },
}));

const ActionButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  borderRadius: theme.spacing(1),
  textTransform: 'none',
  fontWeight: 500,
  padding: theme.spacing(1, 3),
  boxShadow: theme.shadows[2],
  '&:hover': {
    boxShadow: theme.shadows[4],
    transform: 'translateY(-1px)',
  },
  transition: theme.transitions.create(['transform', 'box-shadow'], {
    duration: theme.transitions.duration.short,
  }),
}));

const ErrorAlert = styled(Alert)(({ theme }: { theme: Theme }) => ({
  marginBottom: theme.spacing(2),
  borderRadius: theme.spacing(1),
  '& .MuiAlert-message': {
    fontWeight: 500,
  },
}));

// Generic PageLayout component for searchable pages
function PageLayout<T extends Record<string, unknown>>({
  title,
  searchPlaceholder,
  emptyMessage,
  data,
  loading,
  error,
  searchText,
  onSearchChange,
  columns,
  actions = [],
  exportAction,
}: SearchablePageProps<T>) {

  return (
    <PageContainer maxWidth="xl">
      <PageHeader>
        <PageTitle variant="h3">
          {title}
        </PageTitle>
        <Typography variant="body1" color="text.secondary">
          Manage and search through your {title.toLowerCase()}
        </Typography>
      </PageHeader>

      <SearchContainer elevation={2}>
        <SearchRow>
          <StyledTextField
            label={`Search ${title.toLowerCase()}`}
            variant="outlined"
            value={searchText}
            onChange={onSearchChange}
            placeholder={searchPlaceholder}
            fullWidth={false}
          />
          {exportAction && (
            <ActionButton
              variant="contained"
              onClick={exportAction.onClick}
              disabled={exportAction.disabled}
              startIcon={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                </svg>
              }
            >
              {exportAction.label}
            </ActionButton>
          )}
        </SearchRow>
      </SearchContainer>

      {error && (
        <ErrorAlert severity="error" variant="outlined">
          {error}
        </ErrorAlert>
      )}

      <DataTable
        data={data || []}
        columns={columns}
        loading={loading}
        error={error}
        emptyMessage={emptyMessage}
        searchText={searchText}
        actions={actions}
        hover={true}
        striped={true}
        size="medium"
        stickyHeader={true}
        maxHeight="calc(100vh - 300px)"
      />
    </PageContainer>
  );
}

export default PageLayout;
