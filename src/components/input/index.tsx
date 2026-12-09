import { useContext } from 'react';
import { FieldPath, FieldValues, RegisterOptions, UseFormRegister } from 'react-hook-form';

import { ThemeContext } from '../../contexts/themeContext';

interface InputProps<TFieldValues extends FieldValues> {
    type: string;
    placeholder: string;
    name: FieldPath<TFieldValues>;
    register: UseFormRegister<TFieldValues>;
    error?: string
    rules?: RegisterOptions<TFieldValues>;
    label?: string;
}

export function Input<TFieldValues extends FieldValues>({type, placeholder, name, register, error, rules, label}: InputProps<TFieldValues>) {
    const { theme } = useContext(ThemeContext);
    return (
        <>
            <div className="flex items-center gap-2">
                <label htmlFor={name} className={`${theme === 'light' ? 'text-primary-500' :'text-white'} ${label ? 'font-medium' : 'hidden'}`}>{label}</label>
                {error && (
                    <p className="text-red-500 m-0">{error}</p>
                )}
            </div>
            <input type={type} placeholder={placeholder} id={name} {...register(name, rules)} className="w-full border-2 border-primary-500 rounded-md h-11 px-2 placeholder-gray-400 outline-primary-100" />
        </>
    )
}