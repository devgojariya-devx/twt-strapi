import { DesignSystemProvider, darkTheme } from '@strapi/design-system';
import HomePage from './HomePage';

const App = () => {
  return (
    <DesignSystemProvider theme={darkTheme}>
      <HomePage />
    </DesignSystemProvider>
  );
};

export { App };
