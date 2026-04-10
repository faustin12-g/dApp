import React, { useState, useEffect } from 'react';
import { useContractContext } from '../context/ContractContext';
import { FaSync, FaSpinner, FaClipboard, FaExclamationCircle, FaExclamationTriangle, FaCalendar } from 'react-icons/fa';

const RecordList = () => {
	const { getRecordCount, getRecord, loading, error } = useContractContext();
	const [records, setRecords] = useState([]);
	const [localError, setLocalError] = useState(null);
	const [loadingRecords, setLoadingRecords] = useState(false);

	useEffect(() => {
		fetchAllRecords();
	}, []);

	const fetchAllRecords = async () => {
		setLoadingRecords(true);
		setLocalError(null);

		try {
			const count = await getRecordCount();
			const recordCount = parseInt(count);

			if (recordCount === 0) {
				setRecords([]);
				setLoadingRecords(false);
				return;
			}

			const fetchedRecords = [];
			for (let i = 0; i < recordCount; i++) {
				try {
					const record = await getRecord(i);
					if (!record.isDeleted) {
						fetchedRecords.push({ id: i, ...record });
					}
				} catch (err) {
					console.error(`Error fetching record ${i}:`, err);
				}
			}

			setRecords(fetchedRecords);
		} catch (err) {
			console.error('Error details:', err);
			if (err.message.includes('BAD_DATA') || err.message.includes('could not decode')) {
				setLocalError('❌ Contract not found at this address on the current network. Please verify: 1) You\'re on the correct blockchain network 2) The contract address is correct 3) The contract has been deployed');
			} else {
				setLocalError(err.message);
			}
		} finally {
			setLoadingRecords(false);
		}
	};

	return (
		<div className="max-w-6xl mx-auto">
			<h2 className="text-2xl font-bold text-gray-900 mb-6">All Medical Records</h2>

			{(error || localError) && (
				<div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-2">
					<FaExclamationCircle />
					{error || localError}
				</div>
			)}

			<button
				onClick={fetchAllRecords}
				disabled={loadingRecords}
				className="mb-6 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition disabled:opacity-50 flex items-center gap-2"
			>
				{loadingRecords ? (
					<>
						<FaSpinner className="animate-spin" /> Refreshing...
					</>
				) : (
					<>
						<FaSync /> Refresh Records
					</>
				)}
			</button>

			{loadingRecords && (
				<div className="text-center py-8">
					<p className="text-gray-600 animate-pulse">Loading records...</p>
				</div>
			)}

			{!loadingRecords && records.length === 0 && (
				<div className="text-center py-12 bg-gray-50 rounded-lg">
					<div className="text-4xl mb-3">
						<FaClipboard className="mx-auto" />
					</div>
					<p className="text-gray-600 text-lg">No records found</p>
				</div>
			)}

			{!loadingRecords && records.length > 0 && (
				<>
					<div className="mb-4 p-4 bg-blue-50 rounded-lg flex items-center gap-2">
						<FaClipboard /> <p className="text-blue-900 font-semibold">Total Records: {records.length}</p>
					</div>

					<div className="grid grid-cols-1 gap-4">
						{records.map((record) => (
							<div
								key={record.id}
								className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition bg-white"
							>
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
									<div>
										<p className="text-xs font-semibold text-gray-600 mb-1">ID</p>
										<p className="text-lg font-bold text-indigo-600">#{record.id}</p>
									</div>
									<div>
										<p className="text-xs font-semibold text-gray-600 mb-1">Patient Name</p>
										<p className="text-lg font-semibold text-gray-900">{record.name}</p>
									</div>
									<div>
										<p className="text-xs font-semibold text-gray-600 mb-1">Age & Gender</p>
										<p className="text-gray-900">{record.age} years • {record.gender}</p>
									</div>
									<div>
										<p className="text-xs font-semibold text-gray-600 mb-1">Blood Type</p>
										<p className="text-lg font-bold text-red-600 bg-red-50 px-3 py-1 rounded inline-block">
											{record.bloodType}
										</p>
									</div>
								</div>

								<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
									{record.allergies && (
										<div>
											<p className="text-xs font-semibold text-gray-600 mb-1 flex items-center gap-1">
											<FaExclamationTriangle className="text-red-600" /> Allergies
											</p>
											<p className="text-sm text-red-600 bg-red-50 p-2 rounded">
												{record.allergies}
											</p>
										</div>
									)}
									{record.diagnosis && (
										<div>
											<p className="text-xs font-semibold text-gray-600 mb-1">📋 Diagnosis</p>
											<p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
												{record.diagnosis.substring(0, 50)}
												{record.diagnosis.length > 50 ? '...' : ''}
											</p>
										</div>
									)}
									{record.treatment && (
										<div className="md:col-span-2">
											<p className="text-xs font-semibold text-gray-600 mb-1">💊 Treatment</p>
											<p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
												{record.treatment.substring(0, 100)}
												{record.treatment.length > 100 ? '...' : ''}
											</p>
										</div>
									)}
								</div>

								<div className="text-xs text-gray-500 pt-2 border-t border-gray-200 flex items-center gap-1">
									<FaCalendar /> {new Date(parseInt(record.timestamp) * 1000).toLocaleString()}
								</div>
							</div>
						))}
					</div>
				</>
			)}
		</div>
	);
};

export default RecordList;
