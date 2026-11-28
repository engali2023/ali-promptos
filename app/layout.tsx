import './globals.css';
import {WorkspaceKeyProvider} from './workspace-key-context';
export const metadata={title:'Ali PROMPTOS',description:'Built around free models. Powered by intelligent switching.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><WorkspaceKeyProvider>{children}</WorkspaceKeyProvider></body></html>}
