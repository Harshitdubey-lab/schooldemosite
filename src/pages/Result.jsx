import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sampleStudents } from '../data/mockData';
import { Search, Printer, FileText } from 'lucide-react';

const Result = () => {
  const { register, handleSubmit } = useForm();
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const onSubmit = (data) => {
    const student = sampleStudents.find(
      s => s.regNo === data.regNo && s.exam === data.exam && s.year === data.year
    );
    if (student) {
      setResult(student);
      setError(null);
    } else {
      setResult(null);
      setError('No results found for the provided details.');
    }
  };

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-primary text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Exam Results</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Check your academic performance by entering your exam details and registration number.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-beige/30 mb-8">
          <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-4 gap-6 items-end">
            <div>
              <label className="block text-sm font-bold text-text mb-2">Exam</label>
              <select {...register("exam", { required: true })} className="input-field">
                <option value="Mid Term">Mid Term</option>
                <option value="Final Term">Final Term</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-text mb-2">Academic Year</label>
              <select {...register("year", { required: true })} className="input-field">
                <option value="2026">2026</option>
                <option value="2025">2025</option>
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
                <Search size={18} /> Search
              </button>
            </div>
          </form>
          {error && <p className="text-red-500 mt-4 text-center font-medium">{error}</p>}
        </div>

        {result && (
          <div className="bg-white rounded-3xl shadow-xl border border-beige/40 overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-primary p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <FileText size={24} className="text-accent" />
                <h3 className="font-serif font-bold text-xl">Statement of Marks</h3>
              </div>
              <button onClick={() => window.print()} className="btn-secondary py-1.5 px-4 text-sm flex items-center gap-2">
                <Printer size={16} /> Print
              </button>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-y-4 gap-x-12 mb-8 bg-background p-6 rounded-2xl border border-beige/50">
                <div className="flex justify-between border-b border-beige/40 pb-2">
                  <span className="text-muted font-bold">Student Name:</span>
                  <span className="text-primary font-bold">{result.name}</span>
                </div>
                <div className="flex justify-between border-b border-beige/40 pb-2">
                  <span className="text-muted font-bold">Register No:</span>
                  <span className="text-primary font-bold">{result.regNo}</span>
                </div>
                <div className="flex justify-between border-b border-beige/40 pb-2">
                  <span className="text-muted font-bold">Exam:</span>
                  <span className="text-primary font-bold">{result.exam} {result.year}</span>
                </div>
                <div className="flex justify-between border-b border-beige/40 pb-2">
                  <span className="text-muted font-bold">Status:</span>
                  <span className="text-green-600 font-bold uppercase">{result.result}</span>
                </div>
              </div>

              <div className="text-center">
                <div className="inline-block p-6 rounded-full border-4 border-accent/20 mb-4">
                  <span className="text-5xl font-bold text-primary">{result.percentage}</span>
                </div>
                <p className="text-muted font-medium">Overall Percentage</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Result;
