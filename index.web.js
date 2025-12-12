import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Register the app for web
AppRegistry.registerComponent(appName, () => App);

// Start the app
const rootTag = document.getElementById('root');
if (!rootTag) {
  throw new Error('Root element not found. Make sure there is a div with id="root" in your HTML.');
}

AppRegistry.runApplication(appName, {
  initialProps: {},
  rootTag: rootTag,
});



