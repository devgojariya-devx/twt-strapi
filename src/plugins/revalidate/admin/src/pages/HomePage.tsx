import {
  Alert,
  Box,
  Button,
  Dialog,
  Field,
  Main,
  SingleSelect,
  SingleSelectOption,
  Typography,
} from '@strapi/design-system';
import { ArrowClockwise, WarningCircle } from '@strapi/icons';
import React, { useEffect, useState } from 'react';

const HomePage = () => {
  const [path, setPath] = useState('');
  const [bulkOption, setBulkOption] = useState('custom');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  const bulkOptions = [
    { value: 'custom', label: '⚙️ Custom Path' },
    { value: 'all', label: '🌐 Whole Website' },
    // { value: 'categories', label: '🏷️ Category Pages' },
    // { value: 'products', label: '🛍️ Product Pages' },
    // { value: 'market', label: '🛍️ Market Pages' },
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (success) {
      timer = setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [success]);

  const performRevalidation = async () => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    setShowDialog(false);

    try {
      const response = await fetch(`/revalidate/revalidate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          path,
          bulkOption,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to revalidate');
      }

      setSuccess(true);
      setPath('');
    } catch (err) {
      setError('An error occurred while revalidating');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!path && !bulkOption) {
      setError('Please enter a path or select a bulk option');
      return;
    }

    if (bulkOption === 'custom' && !path) {
      setError('Please enter a valid page path');
      return;
    }
    setShowDialog(true);
  };

  return (
    <Main padding={10}>
      <Box paddingBottom={7}>
        <Typography variant="alpha" tag="h1">
          Page Revalidation
        </Typography>
        <Typography variant="epsilon">
          Update and refresh page content across the website
        </Typography>
      </Box>

      <Box padding={8} background="neutral0" shadow="filterShadow" hasRadius>
        <Box marginBottom={6}>
          <Typography variant="beta" tag="h2">
            Instructions
          </Typography>
          <Box marginTop={2}>
            <Typography variant="omega">
              Select a predefined option to revalidate multiple pages, or Choose "Custom Path" to
              revalidate a specific page Note: Custom paths must start with a forward slash (e.g.,
              "/", "/products", "/categories", "/pages", "/market")
            </Typography>
          </Box>
        </Box>

        <form onSubmit={handleSubmit}>
          <Box marginBottom={4}>
            <Field.Root>
              <Field.Label>Select Revalidation Scope</Field.Label>
              <SingleSelect
                placeholder="Choose what to revalidate"
                onChange={(value: string) => {
                  setBulkOption(value);
                  setError(null);
                }}
                value={bulkOption}
                disabled={loading}
              >
                {bulkOptions.map((option) => (
                  <SingleSelectOption key={option.value} value={option.value}>
                    {option.label}
                  </SingleSelectOption>
                ))}
              </SingleSelect>
            </Field.Root>
          </Box>

          {bulkOption === 'custom' && (
            <Box marginBottom={4}>
              <Field.Root error={error} hint="The specific URL path you want to revalidate">
                <Field.Label>Enter Page Path</Field.Label>
                <Field.Input
                  placeholder="e.g., /products/pista-badaam-24g-plant-protein"
                  name="path"
                  onChange={(e: { target: { value: string } }) => setPath(e.target.value)}
                  value={path}
                  disabled={loading}
                  hint="The specific URL path you want to revalidate"
                />
                <Field.Error />
                <Field.Hint />
              </Field.Root>
            </Box>
          )}

          <Button type="submit" loading={loading} disabled={loading} startIcon={<ArrowClockwise />}>
            {loading
              ? 'Revalidating...'
              : `Revalidate ${bulkOption === 'custom' ? 'Page' : 'Selected Content'}`}
          </Button>

          {error && bulkOption !== 'custom' && (
            <Box marginTop={2} color="danger600">
              <Typography variant="pi">{error}</Typography>
            </Box>
          )}
        </form>

        {success && (
          <Box marginTop={4}>
            <Alert
              closeLabel="Close"
              title="Success"
              variant="success"
              onClose={() => setSuccess(false)}
            >
              Content has been successfully revalidated and cache updated!
            </Alert>
          </Box>
        )}
      </Box>

      <Dialog.Root open={showDialog} onOpenChange={setShowDialog}>
        <Dialog.Content>
          <Dialog.Header>Confirmation</Dialog.Header>
          <Dialog.Body icon={<WarningCircle fill="danger600" />}>
            Are you sure you want to revalidate?
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Cancel>
              <Button fullWidth variant="tertiary">
                Cancel
              </Button>
            </Dialog.Cancel>
            <Dialog.Action>
              <Button fullWidth onClick={performRevalidation} variant="danger-light">
                Confirm
              </Button>
            </Dialog.Action>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Root>
    </Main>
  );
};

export default HomePage;
