import { useEffect, useState, useCallback } from 'react';
import { Contract, BrowserProvider } from 'ethers';

const CONTRACT_ADDRESS = '0xd9145CCE52D386f254917e481eB44e9943F39138';

const ABI = [
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_name",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "_age",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_gender",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_bloodType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_allergies",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_diagnosis",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_treatment",
				"type": "string"
			}
		],
		"name": "addRecord",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "deleteRecord",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"name": "RecordAdded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"name": "RecordDeleted",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "getRecord",
		"outputs": [
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "age",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "gender",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "bloodType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "allergies",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "diagnosis",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "treatment",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isDeleted",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "recordCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "records",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "age",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "gender",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "bloodType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "allergies",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "diagnosis",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "treatment",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isDeleted",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

export const useContract = () => {
	const [contract, setContract] = useState(null);
	const [signer, setSigner] = useState(null);
	const [address, setAddress] = useState(null);
	const [isConnected, setIsConnected] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const connectWallet = async () => {
		try {
			setLoading(true);
			setError(null);
			
			if (!window.ethereum) {
				throw new Error('MetaMask not installed');
			}

			const provider = new BrowserProvider(window.ethereum);
			const accounts = await provider.send('eth_requestAccounts', []);
			const userSigner = await provider.getSigner();

			const contractInstance = new Contract(CONTRACT_ADDRESS, ABI, userSigner);
			
			setAddress(accounts[0]);
			setSigner(userSigner);
			setContract(contractInstance);
			setIsConnected(true);
		} catch (err) {
			setError(err.message);
			console.error('Connection error:', err);
		} finally {
			setLoading(false);
		}
	};

	const disconnectWallet = () => {
		setContract(null);
		setSigner(null);
		setAddress(null);
		setIsConnected(false);
	};

	const addRecord = useCallback(async (name, age, gender, bloodType, allergies, diagnosis, treatment) => {
		if (!contract) throw new Error('Contract not initialized');
		try {
			setLoading(true);
			setError(null);
			const tx = await contract.addRecord(name, age, gender, bloodType, allergies, diagnosis, treatment);
			await tx.wait();
			return tx;
		} catch (err) {
			setError(err.message);
			throw err;
		} finally {
			setLoading(false);
		}
	}, [contract]);

	const getRecord = useCallback(async (id) => {
		if (!contract) throw new Error('Contract not initialized');
		try {
			setLoading(true);
			setError(null);
			const record = await contract.getRecord(id);
			return {
				name: record[0],
				age: record[1].toString(),
				gender: record[2],
				bloodType: record[3],
				allergies: record[4],
				diagnosis: record[5],
				treatment: record[6],
				timestamp: record[7].toString(),
				isDeleted: record[8],
			};
		} catch (err) {
			setError(err.message);
			throw err;
		} finally {
			setLoading(false);
		}
	}, [contract]);

	const getRecordCount = useCallback(async () => {
		if (!contract) throw new Error('Contract not initialized');
		try {
			const count = await contract.recordCount();
			return count.toString();
		} catch (err) {
			setError(err.message);
			throw err;
		}
	}, [contract]);

	const deleteRecord = useCallback(async (id) => {
		if (!contract) throw new Error('Contract not initialized');
		try {
			setLoading(true);
			setError(null);
			const tx = await contract.deleteRecord(id);
			await tx.wait();
			return tx;
		} catch (err) {
			setError(err.message);
			throw err;
		} finally {
			setLoading(false);
		}
	}, [contract]);

	return {
		contract,
		signer,
		address,
		isConnected,
		loading,
		error,
		connectWallet,
		disconnectWallet,
		addRecord,
		getRecord,
		getRecordCount,
		deleteRecord,
	};
};
