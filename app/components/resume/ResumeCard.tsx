import { Icon } from 'next/dist/lib/metadata/types/metadata-types'
import { IconType } from 'react-icons'

interface ResumeCardProps {
    role: string,
    icon: IconType,
    data?: string,
    description?: string,
}



export default function ResumeCard({ role, icon: Icon, data, description }: ResumeCardProps) {
  return (
      <div className='flex items-start space-x-6 bg-blue-950/20 p-4 sm:p-8 rounded-md'>
          <div className='wq-10 h-10 sm:w-14 bg-blue-950 rounded-full'>
              
          </div>
      
    </div>
  )
}
