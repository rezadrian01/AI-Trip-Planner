import * as React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="flex items-center space-x-2">
        <div className="relative flex items-center">
          <input
            type="checkbox"
            className={cn(
              "peer h-4 w-4 shrink-0 rounded-sm border-2 border-gray-400 bg-white shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6] disabled:cursor-not-allowed disabled:opacity-50 appearance-none checked:bg-[#00BFA6] checked:border-[#00BFA6]",
              className
            )}
            ref={ref}
            {...props}
          />
          <Check className="absolute left-0 top-0 h-4 w-4 text-white pointer-events-none hidden peer-checked:block" />
        </div>
        {label && (
          <label
            htmlFor={props.id}
            className="text-sm font-medium leading-none text-gray-900 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
