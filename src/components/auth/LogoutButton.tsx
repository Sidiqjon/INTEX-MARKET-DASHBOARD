import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LogoutOutlined } from '@ant-design/icons'
import { useConfirm } from '../../shared/confirmModal'

const LogoutButton: React.FC = () => {
  const navigate = useNavigate()
  const { confirm, ConfirmModal } = useConfirm()

  const handleLogout = () => {
    confirm({
      title: 'Log out?',
      content: 'Are you sure you want to logout?',
      okText: 'Logout',
      onConfirm: () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('admin')
        navigate('/login')
      },
    })
  }

  return (
    <>
      <button onClick={handleLogout} className='text-[20px] text-[#009398] cursor-pointer'>
        <LogoutOutlined />
      </button>
      {ConfirmModal}
    </>
  )
}
export default LogoutButton