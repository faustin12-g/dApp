import React, { useState } from 'react';
import { useContractContext } from '../context/ContractContext';
import { FaTrash, FaExclamationCircle, FaCheckCircle, FaUser, FaStethoscope, FaPills, FaExclamationTriangle } from 'react-icons/fa';

const RecordViewer = () => {
	const { getRecord, deleteRecord, loading, error } = useContractContext();
	const [recordId, setRecordId] = useState('');
	const [record, setRecord] = useState(null);
	const [localError, setLocalError] = useState(null);
	const [successMessage, setSuccessMessage] = useState(null);

	const handleViewRecord = async (e) => {
		e.preventDefault();
		setLocalError(null);
		setSuccessMessage(null);

		if (!recordId) {
			setLocalError('Please enter a record ID');
			return;
		}

		try {
			const fetchedRecord = await getRecord(parseInt(recordId));
			if (fetchedRecord.isDeleted) {
				setLocalError('This record has been deleted');
				setRecord(null);
			} else {
				setRecord({ id: parseInt(recordId), ...fetchedRecord });
			}
		} catch (err) {
			console.error('Error details:', err);
			if (err.message.includes('BAD_DATA') || err.message.includes('could not decode')) {
				setLocalError('❌ Contract not found. Please verify: 1) Correct blockchain network 2) Correct contract address 3) Contract is deployed');
			} else {
				setLocalError(err.message);
			}
			setRecord(null);
		}
	};

	const handleDeleteRecord = async () => {
		if (!window.confirm('Are you sure you want to delete this record?')) {
			return;
		}

		setLocalError(null);
		setSuccessMessage(null);

		try {
			await deleteRecord(parseInt(recordId));
			setSuccessMessage('Record deleted successfully!');
			setRecord(null);
			setRecordId('');
		} catch (err) {
			setLocalError(err.message);
		}
	};

	return (
		<div className="max-w-2xl mx-auto">
			<h2 className="text-2xl font-bold text-gray-900 mb-6">View & Manage Record</h2>

			{(error || localError) && (
			<div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-2">
				<FaExclamationCircle />
				{error || localError}
			</div>
		)}

		{successMessage && (
			<div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-2">
				<FaCheckCircle /> {successMessage}
			</div>
		)}

			{/* Search Form */}
			<form onSubmit={handleViewRecord} className="mb-8 p-6 bg-gray-50 rounded-lg">
				<div className="flex gap-3">
					<input
						type="number"
						value={recordId}
						onChange={(e) => setRecordId(e.target.value)}
						placeholder="Enter Record ID"
						min="0"
						className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
					/>
					<button
						type="submit"
						disabled={loading}
						className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition disabled:opacity-50"
					>
						{loading ? 'Loading...' : 'Search'}
					</button>
				</div>
			</form>

			{/* Record Display */}
			{record && (
				<div className="space-y-6">
					<div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
						<h3 className="text-lg font-bold text-blue-900 mb-2">Record ID: {record.id}</h3>
						<p className="text-sm text-blue-700">
							Timestamp: {new Date(parseInt(record.timestamp) * 1000).toLocaleString()}
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{/* Personal Information */}
						<div className="border border-gray-200 rounded-lg p-4">
						<h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
							<FaUser /> Personal Information
						</h4>
							<div className="space-y-3">
								<div>
									<p className="text-sm text-gray-600">Name</p>
									<p className="font-semibold text-gray-900">{record.name}</p>
								</div>
								<div>
									<p className="text-sm text-gray-600">Age</p>
									<p className="font-semibold text-gray-900">{record.age} years</p>
								</div>
								<div>
									<p className="text-sm text-gray-600">Gender</p>
									<p className="font-semibold text-gray-900">{record.gender}</p>
								</div>
								<div>
									<p className="text-sm text-gray-600">Blood Type</p>
									<p className="font-semibold text-gray-900 text-lg">{record.bloodType}</p>
								</div>
							</div>
						</div>

						{/* Medical Information */}
						<div className="border border-gray-200 rounded-lg p-4">
						<h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
							<FaStethoscope /> Medical Information
						</h4>
						{record.allergies && (
							<div className="mb-3">
								<p className="text-sm text-gray-600 flex items-center gap-1">
									<FaExclamationTriangle className="text-red-600" /> Allergies
								</p>
								<p className="font-semibold text-red-600">{record.allergies}</p>
							</div>
						)}
						{record.diagnosis && (
							<div className="mb-3">
								<p className="text-sm text-gray-600 flex items-center gap-1">
									📋 Diagnosis
								</p>
								<p className="text-gray-900">{record.diagnosis}</p>
							</div>
						)}
						{record.treatment && (
							<div>
								<p className="text-sm text-gray-600 flex items-center gap-2">
									<FaPills /> Treatment
								</p>
									<p className="text-gray-900">{record.treatment}</p>
								</div>
							)}
						</div>
					</div>

					{/* Action Buttons */}
					<div className="flex gap-3 pt-4">
						<button
							onClick={handleDeleteRecord}
							disabled={loading}
							className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition disabled:opacity-50 flex items-center gap-2"
						>
							<FaTrash /> {loading ? 'Deleting...' : 'Delete Record'}
						</button>
						<button
							onClick={() => {
								setRecord(null);
								setRecordId('');
							}}
							className="px-6 py-2 bg-gray-300 hover:bg-gray-400 text-gray-900 rounded-lg font-medium transition"
						>
							Clear
						</button>
					</div>
				</div>
			)}

			{!record && recordId && !error && !localError && (
				<div className="text-center py-8">
					<p className="text-gray-600">Enter a record ID and click Search to view details</p>
				</div>
			)}
		</div>
	);
};

export default RecordViewer;
