import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sampleStudents } from '../data/mockData';
import { Search, Printer, Award } from 'lucide-react';

const Certificate = () => {
  const { register, handleSubmit } = useForm();
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const onSubmit = (data) => {
    const student = sampleStudents.find(s => s.regNo === data.regNo);
    if (student) {
      setResult({ ...student, type: data.type });
      setError(null);
    } else {
      setResult(null);
      setError('No student found with the provided Registration Number.');
    }
  };

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-primary text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Certificates</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Download your Transfer Certificate or Character Certificate online.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-beige/30 mb-8">
          <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-3 gap-6 items-end">
            <div>
              <label className="block text-sm font-bold text-text mb-2">Certificate Type</label>
              <select {...register("type", { required: true })} className="input-field">
                <option value="Transfer Certificate">Transfer Certificate</option>
                <option value="Character Certificate">Character Certificate</option>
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
            <div>
              <button type="submit" className="btn-primary w-full py-2.5 flex items-center justify-center gap-2">
                <Search size={18} /> Generate
              </button>
            </div>
          </form>
          {error && <p className="text-red-500 mt-4 text-center font-medium">{error}</p>}
        </div>

        {result && (
          <div className="bg-white p-2 shadow-2xl border border-beige/40 max-w-3xl mx-auto relative animate-in slide-in-from-bottom-4">
            {/* Inner Border */}
            <div className="border-[8px] border-double border-primary p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-5 flex items-center justify-center -z-10">
                 <Award size={400} />
              </div>
              
              <div className="flex justify-between items-start mb-10 relative z-10">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white font-serif font-bold text-3xl shadow-lg">
                  SD
                </div>
                <button onClick={() => window.print()} className="btn-outline py-1.5 px-4 text-sm flex items-center gap-2 print:hidden absolute right-0 top-0">
                  <Printer size={16} /> Print
                </button>
              </div>

              <h2 className="font-serif font-bold text-3xl md:text-4xl text-primary leading-tight mb-2 uppercase tracking-wide">
                Swami Dayanand Sarswati
              </h2>
              <p className="text-sm uppercase font-bold text-muted mb-8 tracking-widest">
                Adarsh Higher Secondary School
              </p>
              
              <h3 className="inline-block bg-accent text-white px-8 py-2 font-bold font-serif text-2xl tracking-widest uppercase mb-12 shadow-sm rounded">
                {result.type}
              </h3>

              <div className="text-lg leading-loose text-text max-w-2xl mx-auto font-medium mb-16">
                This is to certify that <span className="font-bold border-b-2 border-primary border-dotted px-4 text-primary">{result.name}</span> 
                {' '} bearing Registration Number <span className="font-bold border-b-2 border-primary border-dotted px-4 text-primary">{result.regNo}</span>
                {' '} has been a bonafide student of this institution. Their conduct and character during the period of study have been <span className="font-bold text-primary">Excellent</span>.
              </div>

              <div className="flex justify-between items-end pt-8">
                <div className="text-center">
                  <p className="text-sm font-bold text-text mb-2">Date: {new Date().toLocaleDateString()}</p>
                </div>
                <div className="text-center">
                  <div className="w-40 border-b-2 border-primary mb-2"></div>
                  <span className="text-sm text-primary font-bold uppercase tracking-wider">Principal</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Certificate;
