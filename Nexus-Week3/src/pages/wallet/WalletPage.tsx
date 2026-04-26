import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ArrowUpRight, ArrowDownLeft, DollarSign, Clock, CheckCircle } from 'lucide-react';

const MOCK_TRANSACTIONS = [
  { id: 1, type: 'deposit', amount: 50000, date: '2024-03-01', status: 'completed', party: 'Stripe Funding' },
  { id: 2, type: 'transfer', amount: -25000, date: '2024-03-05', status: 'completed', party: 'TechWave AI' },
  { id: 3, type: 'transfer', amount: -10000, date: '2024-03-10', status: 'pending', party: 'GreenEnergy Co' },
];

export const WalletPage: React.FC = () => {
  const [balance] = useState(125000);
  const [showModal, setShowModal] = useState<null | 'deposit' | 'withdraw'>(null);
  
  return (
    <div className="space-y-6 animate-fade-in tour-wallet">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Digital Wallet</h1>
        <p className="text-gray-600">Manage your funds and transactions securely.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass shadow-lg border-primary-200">
          <CardBody className="flex flex-col items-center justify-center p-8 space-y-4">
            <div className="p-4 bg-primary-100 rounded-full text-primary-600 animate-pulse-glow">
              <DollarSign size={40} />
            </div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Available Balance</p>
            <h2 className="text-4xl font-extrabold text-gray-900">${balance.toLocaleString()}</h2>
            
            <div className="flex gap-4 mt-6 w-full">
              <Button fullWidth onClick={() => setShowModal('deposit')} leftIcon={<ArrowDownLeft size={18} />}>Deposit</Button>
              <Button fullWidth variant="outline" onClick={() => setShowModal('withdraw')} leftIcon={<ArrowUpRight size={18} />}>Withdraw</Button>
            </div>
          </CardBody>
        </Card>
        
        <Card className="lg:col-span-2 shadow-md">
          <CardHeader>
            <h3 className="text-lg font-medium text-gray-900">Transaction History</h3>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Party</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {MOCK_TRANSACTIONS.map(tx => (
                    <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {tx.type === 'deposit' ? <ArrowDownLeft className="text-success-500 mr-2" size={18}/> : <ArrowUpRight className="text-error-500 mr-2" size={18}/>}
                          <span className="capitalize text-sm font-medium text-gray-900">{tx.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{tx.party}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tx.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {tx.status === 'completed' 
                          ? <Badge variant="success" size="sm" className="flex w-fit items-center"><CheckCircle size={12} className="mr-1"/> Completed</Badge> 
                          : <Badge variant="warning" size="sm" className="flex w-fit items-center"><Clock size={12} className="mr-1"/> Pending</Badge>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl animate-slide-in">
            <h3 className="text-xl font-bold mb-4 capitalize">{showModal} Funds</h3>
            <p className="text-sm text-gray-600 mb-6">Enter the amount you wish to {showModal}. This is a Stripe mock.</p>
            <input type="number" placeholder="Amount ($)" className="w-full px-4 py-3 border rounded-lg mb-6 focus:ring-2 focus:ring-primary-500" />
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(null)}>Cancel</Button>
              <Button onClick={() => setShowModal(null)}>Confirm {showModal}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
