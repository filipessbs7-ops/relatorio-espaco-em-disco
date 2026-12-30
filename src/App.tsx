import { useState } from 'react';
import { 
  HardDrive, 
  Trash2, 
  PlusCircle, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRightLeft,
  FileWarning,
  PieChart as PieChartIcon,
  Info
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend 
} from 'recharts';

interface DriveData {
  id: string;
  label: string;
  total: number; // GB
  used: number; // GB
  junk: number; // GB
  redundant: number; // GB (files that exist in both drives)
  categories: {
    name: string;
    size: number;
    color: string;
  }[];
}

const mockData: { driveC: DriveData; driveD: DriveData } = {
  driveC: {
    id: 'C',
    label: 'Disco Local (C:)',
    total: 500,
    used: 420,
    junk: 45,
    redundant: 12,
    categories: [
      { name: 'Sistema', size: 120, color: '#3b82f6' },
      { name: 'Programas', size: 180, color: '#10b981' },
      { name: 'Arquivos Temporários', size: 45, color: '#f59e0b' },
      { name: 'Usuários', size: 75, color: '#8b5cf6' },
    ]
  },
  driveD: {
    id: 'D',
    label: 'Disco Local (D:)',
    total: 1000,
    used: 300,
    junk: 15,
    redundant: 12,
    categories: [
      { name: 'Jogos', size: 200, color: '#ef4444' },
      { name: 'Backups', size: 85, color: '#6366f1' },
      { name: 'Lixo Reciclável', size: 15, color: '#f59e0b' },
    ]
  }
};

const DriveCard = ({ drive }: { drive: DriveData }) => {
  const free = drive.total - drive.used;
  const usedPercentage = (drive.used / drive.total) * 100;
  
  const chartData = [
    ...drive.categories,
    { name: 'Livre', size: free, color: '#e5e7eb' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 transition-all hover:shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <HardDrive className="text-blue-600" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{drive.label}</h2>
            <p className="text-sm text-gray-500">{drive.total} GB Total</p>
          </div>
        </div>
        <div className="text-right">
          <span className={`text-sm font-semibold ${usedPercentage > 85 ? 'text-red-500' : 'text-green-500'}`}>
            {usedPercentage.toFixed(1)}% Usado
          </span>
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 mb-6 overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-1000 ${usedPercentage > 85 ? 'bg-red-500' : 'bg-blue-500'}`}
          style={{ width: `${usedPercentage}%` }}
        ></div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="size"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 uppercase font-bold">Espaço Livre</p>
          <p className="text-lg font-bold text-gray-800">{free} GB</p>
        </div>
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 uppercase font-bold">Lixo Detectado</p>
          <p className="text-lg font-bold text-orange-600">{drive.junk} GB</p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [cleaning, setCleaning] = useState(false);
  const [migrating, setMigrating] = useState(false);

  const totalJunk = mockData.driveC.junk + mockData.driveD.junk;
  const commonFiles = 12; // Files present on both drives

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
            <PieChartIcon className="text-blue-600" />
            Analisador de Armazenamento
          </h1>
          <p className="text-gray-600 mt-2">Visão geral e otimização dos seus discos locais.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <DriveCard drive={mockData.driveC} />
          <DriveCard drive={mockData.driveD} />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Junk Cleanup Section */}
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500">
            <div className="flex items-center gap-3 mb-4">
              <Trash2 className="text-orange-500" />
              <h3 className="font-bold text-gray-800">Limpeza de Lixo</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Encontramos <strong>{totalJunk} GB</strong> de arquivos inúteis (cache, temporários e logs).
            </p>
            <ul className="text-xs text-gray-500 mb-4 space-y-1">
              <li>• Cache do Windows: 12 GB</li>
              <li>• Arquivos temporários: 28 GB</li>
              <li>• Lixeira: 20 GB</li>
            </ul>
            <button 
              onClick={() => {
                setCleaning(true);
                setTimeout(() => setCleaning(false), 2000);
              }}
              className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {cleaning ? 'Limpando...' : 'Limpar Agora'}
            </button>
          </div>

          {/* Consolidation Section */}
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
            <div className="flex items-center gap-3 mb-4">
              <ArrowRightLeft className="text-blue-500" />
              <h3 className="font-bold text-gray-800">Unificação de Arquivos</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Existem <strong>{commonFiles} GB</strong> de arquivos duplicados entre o C: e D:.
            </p>
            <div className="bg-blue-50 p-3 rounded-lg mb-4">
              <p className="text-xs text-blue-700">
                <Info size={14} className="inline mr-1" />
                Dica: Mova a pasta "Documentos" do C: para o D: para liberar 45GB de espaço no sistema.
              </p>
            </div>
            <button 
              onClick={() => {
                setMigrating(true);
                setTimeout(() => setMigrating(false), 2000);
              }}
              className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
            >
              {migrating ? 'Migrando...' : 'Mover para Disco D'}
            </button>
          </div>

          {/* Health Status */}
          <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="text-green-500" />
              <h3 className="font-bold text-gray-800">Saúde dos Discos</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Fragmentação (C:)</span>
                <span className="font-bold text-green-600">2% (Ótimo)</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Fragmentação (D:)</span>
                <span className="font-bold text-orange-600">14% (Sugerido)</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Temperatura</span>
                <span className="font-bold text-green-600">38°C</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <AlertTriangle size={14} className="text-yellow-500" />
                <span>SSD C: está chegando a 90% da capacidade.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Recommendations */}
        <div className="mt-8 bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-gray-800 p-4">
            <h3 className="text-white font-bold flex items-center gap-2">
              <FileWarning size={18} />
              Recomendações de Otimização
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="p-2 bg-red-100 rounded-full">
                  <PlusCircle className="text-red-500" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Mover Jogos do C: para D:</h4>
                  <p className="text-sm text-gray-600">Detectamos 80GB de jogos no disco de sistema. Mover para o D: aumentará a performance do Windows.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="p-2 bg-yellow-100 rounded-full">
                  <Trash2 className="text-yellow-500" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Limpar Pasta de Downloads</h4>
                  <p className="text-sm text-gray-600">A pasta possui 22GB de instaladores antigos (.exe, .msi) que não são mais necessários.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="p-2 bg-green-100 rounded-full">
                  <ArrowRightLeft className="text-green-500" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Habilitar Sensor de Armazenamento</h4>
                  <p className="text-sm text-gray-600">Deixe o Windows limpar arquivos temporários automaticamente toda semana.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
