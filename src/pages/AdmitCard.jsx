import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sampleStudents } from '../data/mockData';
import { Search, Printer } from 'lucide-react';

const AdmitCard = () => {
  const { register, handleSubmit } = useForm();
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const onSubmit = (data) => {
    const student = sampleStudents.find(
      s => s.regNo === data.regNo && s.exam === data.exam
    );
    if (student) {
      setResult(student);
      setError(null);
    } else {
      setResult(null);
      setError('No admit card found for the provided details.');
    }
  };

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-primary text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Download Admit Card</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Get your examination admit card online. Ensure all details are correct before printing.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-beige/30 mb-8 flex flex-col md:flex-row gap-6 items-end">
          <form onSubmit={handleSubmit(onSubmit)} className="w-full flex-grow grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-bold text-text mb-2">Exam Name</label>
              <select {...register("exam", { required: true })} className="input-field">
                <option value="Mid Term">Mid Term</option>
                <option value="Final Term">Final Term</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-text mb-2">Register No.</label>
              <input 
                type="text" 
                {...register("regNo", { required: true })} 
                placeholder="e.g. REG2026001"
                className="input-field"
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className="btn-primary w-full py-2.5 flex items-center justify-center gap-2">
                <Search size={18} /> Search
              </button>
            </div>
          </form>
        </div>
        {error && <p className="text-red-500 mb-8 text-center font-medium">{error}</p>}

        {result && (
          <div className="bg-white p-8 rounded-xl shadow-2xl border border-beige/40 max-w-2xl mx-auto relative animate-in slide-in-from-bottom-4">
            {/* Header */}
            <div className="flex justify-between items-start border-b-2 border-primary pb-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-serif font-bold text-2xl">
                  SD
                </div>
                <div>
                  <h2 className="font-serif font-bold text-xl text-primary leading-tight">Swami Dayanand Sarswati</h2>
                  <p className="text-xs uppercase font-bold text-muted">Adarsh Higher Secondary School</p>
                </div>
              </div>
              <button onClick={() => window.print()} className="btn-outline py-1.5 px-4 text-sm flex items-center gap-2 print:hidden">
                <Printer size={16} /> Print
              </button>
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h3 className="inline-block border-2 border-primary px-4 py-1 font-bold text-primary tracking-widest uppercase">
                Admit Card - {result.exam}
              </h3>
            </div>

            {/* Details */}
            <div className="flex gap-8 mb-8">
              <div className="w-32 h-40 bg-background border-2 border-beige/50 flex items-center justify-center shrink-0">
                <span className="text-muted text-sm">Photo</span>
              </div>
              <div className="flex-grow grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div>
                  <span className="block text-muted text-xs font-bold uppercase mb-1">Student Name</span>
                  <span className="font-bold text-primary">{result.name}</span>
                </div>
                <div>
                  <span className="block text-muted text-xs font-bold uppercase mb-1">Register No</span>
                  <span className="font-bold text-primary">{result.regNo}</span>
                </div>
                <div>
                  <span className="block text-muted text-xs font-bold uppercase mb-1">Class & Section</span>
                  <span className="font-bold text-primary">Class 10 - A</span>
                </div>
                <div>
                  <span className="block text-muted text-xs font-bold uppercase mb-1">DOB</span>
                  <span className="font-bold text-primary">15-08-2010</span>
                </div>
              </div>
            </div>

            {/* Signatures */}
            <div className="flex justify-between items-end mt-12 pt-8 border-t border-beige/40">
              <div className="text-center">
                <div className="w-32 border-b border-primary mb-2"></div>
                <span className="text-xs text-muted font-bold">Student Signature</span>
              </div>
              <div className="text-center">
                <div className="w-32 border-b border-primary mb-2"></div>
                <span className="text-xs text-muted font-bold">Principal Signature</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdmitCard;
