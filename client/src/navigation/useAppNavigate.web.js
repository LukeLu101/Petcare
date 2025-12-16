import { useNavigate } from 'react-router-dom';

// On web, return the react-router navigate function directly
export default function useAppNavigate() {
  return useNavigate();
}