import { AuthProvider } from '../src/context/AuthContext';
import ClientActivityMonitor from '../src/components/ClientActivityMonitor';
import './globals.css';

export const metadata = {
  title: 'MERN Todo App',
  description: 'A full-stack todo application with auto-logout functionality',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <AuthProvider>
          {children}
          <ClientActivityMonitor />
        </AuthProvider>
      </body>
    </html>
  );
}
