import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>
        {children}
      </main>
    </div>
  );
}
