import { toast } from "react-toastify"
import { usePatientStore } from "../store"
import { Patient } from "../types"
import PatientDetailItem from "./PatientDetailItem"

type PatientDetailsProps = {
    patient: Patient
}

const PatientDetails = ({ patient }: PatientDetailsProps) => {

    const { deletePatient, getPatientById } = usePatientStore()

    const handleDeletePatient = () => {
        deletePatient(patient.id)
        toast.error("Paciente Eliminado")
    }

    return (
        <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
            <PatientDetailItem label="ID" text={patient.id} />
            <PatientDetailItem label="Nombre" text={patient.name} />
            <PatientDetailItem label="Propietario" text={patient.caretaker} />
            <PatientDetailItem label="Email" text={patient.email} />
            <PatientDetailItem label="Fecha Alta" text={patient.date.toString()} />
            <PatientDetailItem label="Síntomas" text={patient.symptoms} />

            <div className="flex flex-col lg:flex-row justify-between gap-3 mt-10">
                <button
                    type="button"
                    className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
                    onClick={() => getPatientById(patient.id)}
                >Editar</button>

                <button
                    type="button"
                    className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
                    onClick={() => handleDeletePatient()}
                >Eliminar</button>
            </div>
        </div>
    )
}

export default PatientDetails