import { RegistationForm } from "@/components/modules/Auth/registation-form";

const Registation = () => {
    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm md:max-w-4xl">
                <RegistationForm />
            </div>
        </div>
    );
};

export default Registation;