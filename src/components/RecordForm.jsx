import React, { useState } from 'react';
import { useContractContext } from '../context/ContractContext';
import { FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';

const RecordForm = () => {
	const { addRecord, loading, error } = useContractContext();
	const [formData, setFormData] = useState({
		name: '',
		age: '',
		gender: '',
		bloodType: '',
		allergies: '',
		diagnosis: '',
		treatment: '',
	});
	const [success, setSuccess] = useState(false);
	const [localError, setLocalError] = useState(null);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setSuccess(false);
		setLocalError(null);

		// Validation
		if (!formData.name || !formData.age || !formData.gender || !formData.bloodType) {
			setLocalError('Please fill in all required fields');
			return;
		}

		try {
			await addRecord(
				formData.name,
				parseInt(formData.age),
				formData.gender,
				formData.bloodType,
				formData.allergies,
				formData.diagnosis,
				formData.treatment
			);
			setSuccess(true);
			setFormData({
				name: '',
				age: '',
				gender: '',
				bloodType: '',
				allergies: '',
				diagnosis: '',
				treatment: '',
			});
			setTimeout(() => setSuccess(false), 5000);
		} catch (err) {
			console.error('Error details:', err);
			if (err.message.includes('BAD_DATA') || err.message.includes('could not decode')) {
				setLocalError('❌ Contract not found. Please verify: 1) Correct blockchain network 2) Correct contract address 3) Contract is deployed');
			} else {
				setLocalError(err.message);
			}
		}
	};

	return (
		<div className="max-w-2xl mx-auto">
			<h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Medical Record</h2>

			{success && (
			<div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-2">
				<FaCheckCircle /> Record added successfully! Transaction confirmed.
			</div>
		)}

		{(error || localError) && (
			<div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center gap-2">
				<FaExclamationCircle />
				</div>
			)}

			<form onSubmit={handleSubmit} className="space-y-6">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					{/* Name */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Patient Name *
						</label>
						<input
							type="text"
							name="name"
							value={formData.name}
							onChange={handleChange}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
							placeholder="John Doe"
							required
						/>
					</div>

					{/* Age */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Age *
						</label>
						<input
							type="number"
							name="age"
							value={formData.age}
							onChange={handleChange}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
							placeholder="30"
							min="0"
							max="150"
							required
						/>
					</div>

					{/* Gender */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Gender *
						</label>
						<select
							name="gender"
							value={formData.gender}
							onChange={handleChange}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
							required
						>
							<option value="">Select Gender</option>
							<option value="Male">Male</option>
							<option value="Female">Female</option>
							<option value="Other">Other</option>
						</select>
					</div>

					{/* Blood Type */}
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Blood Type *
						</label>
						<select
							name="bloodType"
							value={formData.bloodType}
							onChange={handleChange}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
							required
						>
							<option value="">Select Blood Type</option>
							<option value="O+">O+</option>
							<option value="O-">O-</option>
							<option value="A+">A+</option>
							<option value="A-">A-</option>
							<option value="B+">B+</option>
							<option value="B-">B-</option>
							<option value="AB+">AB+</option>
							<option value="AB-">AB-</option>
						</select>
					</div>
				</div>

				{/* Allergies */}
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Allergies
					</label>
					<textarea
						name="allergies"
						value={formData.allergies}
						onChange={handleChange}
						rows="3"
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
						placeholder="List any known allergies (e.g., Penicillin, Peanuts)"
					/>
				</div>

				{/* Diagnosis */}
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Diagnosis
					</label>
					<textarea
						name="diagnosis"
						value={formData.diagnosis}
						onChange={handleChange}
						rows="3"
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
						placeholder="Medical diagnosis details"
					/>
				</div>

				{/* Treatment */}
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Treatment
					</label>
					<textarea
						name="treatment"
						value={formData.treatment}
						onChange={handleChange}
						rows="3"
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
						placeholder="Treatment information and recommendations"
					/>
				</div>

				{/* Submit Button */}
				<button
					type="submit"
					disabled={loading}
					className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
				>
					{loading ? (
						<>
						<FaSpinner className="animate-spin" /> Processing...
					</>
				) : (
					<>
						<FaCheckCircle /> Add Record to Blockchain
					</>
				)}
			</button>
		</form>
	</div>
);
};

export default RecordForm;

