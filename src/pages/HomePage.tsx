import { Link } from 'react-router-dom';
import { Languages, Hash, ArrowRight, Zap, Shield, Moon } from 'lucide-react';
import { Card, CardBody } from '../components/ui';

const features = [
  {
    title: 'Text Translator',
    description: 'Translate text between 15+ languages with RapidAPI integration',
    icon: Languages,
    path: '/translator',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Random String Generator',
    description: 'Generate secure random strings with customizable options',
    icon: Hash,
    path: '/generator',
    gradient: 'from-emerald-500 to-teal-500',
  },
];

const highlights = [
  {
    icon: Zap,
    title: 'Fast & Reliable',
    description: 'Optimized for performance with instant results',
  },
  {
    icon: Shield,
    title: 'Secure',
    description: 'All processing done locally when possible',
  },
  {
    icon: Moon,
    title: 'Dark Mode',
    description: 'Easy on the eyes with automatic theme detection',
  },
];

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="text-center py-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">ToolKit</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A collection of essential developer utilities with a beautiful, modern interface
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        {features.map(({ title, description, icon: Icon, path, gradient }) => (
          <Link key={path} to={path}>
            <Card className="h-full hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
              <CardBody className="p-6">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${gradient} mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                  {title}
                  <ArrowRight className="h-5 w-5 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                </h2>
                <p className="text-gray-600 dark:text-gray-400">{description}</p>
              </CardBody>
            </Card>
          </Link>
        ))}
      </section>

      <section className="grid sm:grid-cols-3 gap-6">
        {highlights.map(({ icon: Icon, title, description }) => (
          <div key={title} className="text-center p-6">
            <div className="inline-flex p-3 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
              <Icon className="h-6 w-6 text-blue-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
