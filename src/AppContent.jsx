import React from 'react';
import { useContractContext } from './context/ContractContext';
import RecordForm from './components/RecordForm';
import RecordViewer from './components/RecordViewer';
import RecordList from './components/RecordList';
import { FaWallet, FaPlus, FaSearch, FaClipboard, FaExclamationCircle } from 'react-icons/fa';

const AppContent = () => {
	const [activeTab, setActiveTab] = React.useState('add');
	const { isConnected, address, loading, error, connectWallet, disconnectWallet } = useContractContext();

	return (
		<div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
			{/* Header */}
			<header className="bg-white shadow">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
					<div className="flex justify-between items-center">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">Medical Records</h1>
							<p className="text-gray-600 mt-1">Secure Blockchain-Based Health Records</p>
						</div>
						<div className="flex items-center gap-4">
							{isConnected ? (
								<div className="flex flex-col items-end">
									<p className="text-sm text-gray-600">Connected Wallet</p>
									<p className="text-sm font-mono font-bold text-indigo-600">
										{address?.slice(0, 6)}...{address?.slice(-4)}
									</p>
									<button
										onClick={disconnectWallet}
										className="mt-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition"
									>
										Disconnect
									</button>
								</div>
							) : (
								<button
									onClick={connectWallet}
									disabled={loading}
									className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition disabled:opacity-50"
								>
									{loading ? 'Connecting...' : 'Connect Wallet'}
								</button>
							)}
						</div>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{error && (
					<div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
						<p className="font-semibold mb-2 flex items-center gap-2">
							<FaExclamationCircle /> Error
						</p>
						<p className="mb-2">{error}</p>
						{(error.includes('BAD_DATA') || error.includes('could not decode')) && (
							<div className="text-sm bg-red-50 p-3 rounded mt-2">
								<p className="font-semibold mb-1 flex items-center gap-2">
									<FaExclamationCircle /> Troubleshooting:
								</p>
								<ul className="list-disc list-inside space-y-1">
									<li>Check MetaMask: Select the correct blockchain network</li>
									<li>Verify contract address: {`0xd9145CCE52D386f254917e481eB44e9943F39138`}</li>
									<li>Ensure the contract is deployed on your current network</li>
								</ul>
							</div>
						)}
						{error.includes('MetaMask') && (
							<p className="text-sm">
								<strong>Solution:</strong> Install MetaMask from{' '}
								<a href="https://metamask.io/" target="_blank" rel="noopener noreferrer" className="underline font-bold">
									metamask.io
								</a>{' '}
								and create a wallet to get started.
							</p>
						)}
					</div>
				)}

				{!isConnected ? (
					<div className="text-center py-12">
						<div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
							<div className="text-5xl mb-4 text-indigo-600">
								<FaWallet className="mx-auto" />
							</div>
							<h2 className="text-2xl font-bold text-gray-900 mb-2">Connect Your Wallet</h2>
							<p className="text-gray-600 mb-6">
								Please connect your MetaMask wallet to access medical records. 
								<br />
								<span className="text-sm text-blue-600 font-medium">
									Don't have MetaMask?{' '}
									<a href="https://metamask.io/" target="_blank" rel="noopener noreferrer" className="underline">
										Download it here
									</a>
								</span>
							</p>
							<button
								onClick={connectWallet}
								disabled={loading}
								className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition disabled:opacity-50"
							>
								{loading ? 'Connecting...' : 'Connect Wallet'}
							</button>
						</div>
					</div>
				) : (
					<>
						{/* Tabs */}
						<div className="flex gap-2 mb-6 border-b border-gray-200">
							{[
								{ id: 'add', label: 'Add Record', icon: <FaPlus /> },
								{ id: 'view', label: 'View Record', icon: <FaSearch /> },
								{ id: 'list', label: 'All Records', icon: <FaClipboard /> },
							].map((tab) => (
								<button
									key={tab.id}
									onClick={() => setActiveTab(tab.id)}
									className={`px-6 py-3 font-medium border-b-2 transition flex items-center gap-2 ${
										activeTab === tab.id
											? 'border-indigo-600 text-indigo-600'
											: 'border-transparent text-gray-600 hover:text-gray-900'
									}`}
								>
									{tab.icon}
									{tab.label}
								</button>
							))}
						</div>

						{/* Tab Content */}
						<div className="bg-white rounded-lg shadow-lg p-8">
							{activeTab === 'add' && <RecordForm />}
							{activeTab === 'view' && <RecordViewer />}
							{activeTab === 'list' && <RecordList />}
						</div>
					</>
				)}
			</main>

			{/* Footer */}
			<footer className="bg-white border-t border-gray-200 mt-12">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
					<p className="text-center text-gray-600 text-sm">
						Built on Blockchain | Contract Address: {`0xd9145CCE52D386f254917e481eB44e9943F39138`}
					</p>
				</div>
			</footer>
		</div>
	);
};

export default AppContent;
