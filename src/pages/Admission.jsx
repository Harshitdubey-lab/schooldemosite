import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { saveAdmission } from '../utils/storage';
import { CheckCircle2 } from 'lucide-react';

const Admission = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [successData, setSuccessData] = useState(null);

  const onSubmit = async (data) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Save to mock database
    const refNo = saveAdmission(data);
    setSuccessData({ ...data, refNo });
    reset();
  };

  if (successData) {
    return (
      <div className="bg-background min-h-screen py-20 px-4 flex items-center justify-center">
        <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg w-full text-center border border-beige/30">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-serif font-bold text-primary mb-4">Application Submitted!</h2>
          <p className="text-muted mb-6">
            Thank you, {successData.firstName} {successData.lastName}. Your application for Class {successData.class} has been successfully submitted.
          </p>
          <div className="bg-background p-6 rounded-2xl mb-8 border border-beige/50 text-left">
            <p className="text-sm text-muted font-bold uppercase tracking-wider mb-2">Your Reference Number</p>
            <p className="text-3xl font-bold text-primary tracking-widest">{successData.refNo}</p>
            <p className="text-xs text-muted mt-2">Please save this reference number. You will need it to check your admission status.</p>
          </div>
          <button 
            onClick={() => setSuccessData(null)}
            className="btn-primary w-full"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-primary text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Online Admission</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Apply for the upcoming academic session. Please fill in all the details carefully.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-beige/30 relative">
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
            {/* Academic Details */}
            <div>
              <h3 className="text-xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm">1</span>
                Academic Details
              </h3>
              <div className="grid md:grid-cols-2 gap-6 pl-11">
                <div>
                  <label className="block text-sm font-bold text-text mb-2">Class Applying For *</label>
                  <select 
                    {...register("class", { required: "Class is required" })}
                    className="input-field"
                  >
                    <option value="">Select Class</option>
                    {[9, 10, 11, 12].map(c => <option key={c} value={c}>Class {c}</option>)}
                  </select>
                  {errors.class && <p className="text-red-500 text-xs mt-1">{errors.class.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-text mb-2">Admission Date *</label>
                  <input 
                    type="date" 
                    {...register("admissionDate", { required: "Date is required" })}
                    className="input-field"
                  />
                  {errors.admissionDate && <p className="text-red-500 text-xs mt-1">{errors.admissionDate.message}</p>}
                </div>
              </div>
            </div>

            {/* Student Details */}
            <div className="pt-8 border-t border-beige/40">
              <h3 className="text-xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm">2</span>
                Student Details
              </h3>
              <div className="grid md:grid-cols-2 gap-6 pl-11">
                <div>
                  <label className="block text-sm font-bold text-text mb-2">First Name *</label>
                  <input 
                    type="text" 
                    placeholder="Enter first name"
                    {...register("firstName", { required: "First name is required" })}
                    className="input-field"
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-text mb-2">Last Name *</label>
                  <input 
                    type="text" 
                    placeholder="Enter last name"
                    {...register("lastName", { required: "Last name is required" })}
                    className="input-field"
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-text mb-2">Gender *</label>
                  <select 
                    {...register("gender", { required: "Gender is required" })}
                    className="input-field"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-text mb-2">Date of Birth *</label>
                  <input 
                    type="date" 
                    {...register("dob", { required: "Date of Birth is required" })}
                    className="input-field"
                  />
                  {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob.message}</p>}
                </div>
              </div>
            </div>

            {/* Guardian Details */}
            <div className="pt-8 border-t border-beige/40">
              <h3 className="text-xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm">3</span>
                Guardian Details
              </h3>
              <div className="grid md:grid-cols-2 gap-6 pl-11">
                <div>
                  <label className="block text-sm font-bold text-text mb-2">Guardian Name *</label>
                  <input 
                    type="text" 
                    placeholder="Enter guardian name"
                    {...register("guardianName", { required: "Guardian name is required" })}
                    className="input-field"
                  />
                  {errors.guardianName && <p className="text-red-500 text-xs mt-1">{errors.guardianName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-text mb-2">Mobile Number *</label>
                  <input 
                    type="tel" 
                    placeholder="Enter mobile number"
                    {...register("mobile", { 
                      required: "Mobile number is required",
                      pattern: { value: /^[0-9]{10}$/, message: "Invalid 10-digit number" }
                    })}
                    className="input-field"
                  />
                  {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-text mb-2">Full Address *</label>
                  <textarea 
                    rows="3"
                    placeholder="Enter residential address"
                    {...register("address", { required: "Address is required" })}
                    className="input-field resize-none"
                  ></textarea>
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-beige/40 pl-11 flex justify-end">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-primary w-full md:w-auto px-12 py-3 text-lg flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Submitting...</span>
                ) : (
                  'Submit Application'
                )}
              </button>
            </div>
            
          </form>
          
        </div>
      </div>
    </div>
  );
};

export default Admission;
