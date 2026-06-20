import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button, Card, CardBody } from '../components/ui';

export default function NotFoundPage() {
  return (
    <div className="max-w-md mx-auto text-center py-20">
      <Card>
        <CardBody className="p-8">
          <div className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500 mb-4">
            404
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Page Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link to="/">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </CardBody>
      </Card>
    </div>
  );
}
