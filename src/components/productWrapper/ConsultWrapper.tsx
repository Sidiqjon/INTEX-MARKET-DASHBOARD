import React from 'react'
import ConsultCard from '../card/ConsultCard'
import { useConsultation, type ConsultationParams } from '../../service/UseConsult'
import toast from 'react-hot-toast'
import { useParamsHook } from '../../shared/hooks/UseSearchParams'
import { useConfirm } from '../../shared/confirmModal'

interface Consultation {
  id: string
  clientName: string
  clientPhone: string
  check: boolean
  createdAt: string
}

const ConsultWrapper = () => {
  const { getParam } = useParamsHook()
  const search = getParam("search") || ""
  const queryParams: ConsultationParams = {
    search: search,
  }
  const { getConsultations, deleteConsultations, updateConsultations } = useConsultation()
  const { data } = getConsultations(queryParams)
  const allconsultations: Consultation[] = data || [];
  const { mutate: deleteConsultation } = deleteConsultations()
  const { mutate: toggleCheck } = updateConsultations()
  const { confirm, ConfirmModal } = useConfirm();

  const handleDelete = (id: string) => {
    confirm({
      title: 'Delete consultation?',
      content: 'Are you sure you want to delete this consultation?',
      okText: 'Delete',
      onConfirm: () => {
        deleteConsultation(id, {
          onSuccess: () => toast.success('Consultation deleted successfully'),
          onError: () => toast.error('Failed to delete consultation'),
        });
      },
    });
  }

  const toggleCompleted = (consultation: Consultation) => {
    toggleCheck(
      { id: consultation.id, check: !consultation.check },
      {
        onSuccess: () => toast.success(!consultation.check ? 'Marked as completed' : 'Marked as not completed'),
        onError: () => toast.error('Failed to update consultation status'),
      }
    )
  }

  return (
    <>
      {allconsultations?.map((consultation) => (
        <ConsultCard
          key={consultation.id}
          name={consultation.clientName}
          phone={consultation.clientPhone}
          time={new Date(consultation.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          date={new Date(consultation.createdAt).toLocaleDateString()}
          isCompleted={consultation.check}
          onToggleCompleted={() => toggleCompleted(consultation)}
          onDelete={() => handleDelete(consultation.id)}
        />
      ))}
      {ConfirmModal}
    </>
  )
}
export default React.memo(ConsultWrapper)