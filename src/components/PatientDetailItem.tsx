type PatientDetailItemProps = {
    text: string
    label: string
}

const PatientDetailItem = ({ label, text }: PatientDetailItemProps) => {
    return (
        <p className="font-bold mb-3 text-gray-700 uppercase">{label}:
            <span className="font-normal normal-case"> {text}</span>
        </p>
    )
}

export default PatientDetailItem