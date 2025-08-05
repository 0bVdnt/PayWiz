import { Link } from 'react-router-dom'
export default function Footer({label, text, linkTo}) {
    return <div className="pt-6 text-center">
        <div className="text-gray-600">
            {label}{' '}
            <Link className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200" to={linkTo}>
                {text}
            </Link>
        </div>
    </div>
}