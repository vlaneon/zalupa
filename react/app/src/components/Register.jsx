import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Eralogo from '../img/ERAlogo.png'

const Register = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        first_name: '',
        email: '',
        password: '',
        password2: ''
    })
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        const payload = {
            first_name: formData.first_name,
            email: formData.email,
            username: formData.email.split('@')[0],
            password: formData.password,
            password2: formData.password2
        }

        try {
            const response = await fetch('http://127.0.0.1:8000/api/register/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            const data = await response.json()

            if (response.ok) {
                localStorage.setItem('token', data.token)
                localStorage.setItem('userName', data.user.first_name || data.user.username)
                navigate('/')
            } else {
                setError(JSON.stringify(data))
            }
        } catch (err) {
            setError('Ошибка соединения с сервером')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className='font-BonaNova min-h-screen bg-gradient-to-br from-[#735751] to-[#8B6B61] flex items-center justify-center p-4'>
            <div className='w-full max-w-md'>
                <div className='text-center mb-8'>
                    <img 
                        src={Eralogo} 
                        alt="ERA Coffee" 
                        className="h-20 mx-auto mb-4 cursor-pointer hover:opacity-80 transition"
                        onClick={() => navigate('/')}
                    />
                    <h1 className='text-white text-3xl font-bold'>Регистрация</h1>
                    <p className='text-[#dcd7d5] mt-2'>Создайте новый аккаунт</p>
                </div>

                <div className='bg-white rounded-[20px] shadow-2xl p-8'>
                    <form onSubmit={handleSubmit} className='space-y-5'>
                        <div>
                            <label className='block text-[#735751] text-lg mb-2 font-medium'>Имя</label>
                            <input
                                type="text"
                                name="first_name"
                                value={formData.first_name}
                                onChange={handleChange}
                                placeholder="Ваше имя"
                                className='w-full px-4 py-3 rounded-[10px] border-2 border-gray-200 focus:border-[#735751] focus:outline-none transition duration-200 text-lg'
                                required
                            />
                        </div>

                        <div>
                            <label className='block text-[#735751] text-lg mb-2 font-medium'>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                className='w-full px-4 py-3 rounded-[10px] border-2 border-gray-200 focus:border-[#735751] focus:outline-none transition duration-200 text-lg'
                                required
                            />
                        </div>

                        <div>
                            <label className='block text-[#735751] text-lg mb-2 font-medium'>Пароль</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Минимум 6 символов"
                                className='w-full px-4 py-3 rounded-[10px] border-2 border-gray-200 focus:border-[#735751] focus:outline-none transition duration-200 text-lg'
                                required
                            />
                        </div>

                        <div>
                            <label className='block text-[#735751] text-lg mb-2 font-medium'>Подтвердите пароль</label>
                            <input
                                type="password"
                                name="password2"
                                value={formData.password2}
                                onChange={handleChange}
                                placeholder="Повторите пароль"
                                className='w-full px-4 py-3 rounded-[10px] border-2 border-gray-200 focus:border-[#735751] focus:outline-none transition duration-200 text-lg'
                                required
                            />
                        </div>

                        {error && (
                            <div className='bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-[10px] text-sm'>
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className='w-full bg-[#735751] text-white py-3 rounded-[10px] text-xl font-medium hover:bg-[#8B6B61] transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {isLoading ? 'Регистрируем...' : 'Зарегистрироваться'}
                        </button>
                    </form>

                    <div className='mt-6 text-center'>
                        <p className='text-gray-500'>
                            Уже есть аккаунт?{' '}
                            <button
                                onClick={() => navigate('/login')}
                                className='text-[#735751] font-medium hover:text-[#8B6B61] transition'
                            >
                                Войти
                            </button>
                        </p>
                    </div>
                </div>

                <div className='text-center mt-6'>
                    <button
                        onClick={() => navigate('/')}
                        className='text-white hover:text-[#dcd7d5] transition'
                    >
                        ← На главную
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Register