interface ControlFieldProps {
  label: string;
  children: React.ReactNode;
}
 
export const ControlField = ({ label, children }: ControlFieldProps) => (
  <div className="space-y-1">
    <label className="text-[10px] text-slate-500 uppercase block mb-1 font-semibold">
      {label}
    </label>
    {children}
  </div>
);