import './App.css'
import { Who } from './components/Who'
import { Header } from './components/Header'
import { Projects } from './components/Projects'
import { Articles } from './components/Articles'
import { ArticleEditorPage } from './components/ArticleEditor'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { WorkExperience } from './components/WorkExperience'
import CookieConsent from "react-cookie-consent";
import { currentProjectsHeight } from './consts/sizes'

function App() {

	const [nightMode, setNightMode] = useState(true)
	const [currentPage, setCurrentPage] = useState('home')

	const { i18n, t } = useTranslation()

	useEffect(() => {
		if (nightMode) {
			document.body.classList.add('dark');
		} else {
			document.body.classList.remove('dark');
		}
	}, [nightMode]);

	useEffect(() => {
		const params = window.location.href.split('?')[1]?.split('&').map(param => param.split('=')).reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {})
		params && params['locale'] && i18n.changeLanguage(params['locale'])

		if (params && params['page']) {
			setCurrentPage(params['page'])
		}

		const action = params && params['action'] && params['action'].split('-')
		if (action && action[0] === 'contact' && action[1] === 'mail') {
			window.location = "mailto:marcollerdeveloper@gmail.com?subject=" + t('contact_subject') + "&body=" + t('contact_body')
			window.history.pushState(null, null, window.location.pathname + "?locale=" + i18n.language)
		} else if (action && action[0].includes('helios')) {
			window.scrollTo({ top: currentProjectsHeight, behavior: 'smooth' })
		}

	}, [])

	const navigateTo = (page) => {
		const url = new URL(window.location.href)
		if (page === 'home') {
			url.searchParams.delete('page')
		} else {
			url.searchParams.set('page', page)
		}
		url.searchParams.delete('article')
		window.history.pushState({}, '', url)
		setCurrentPage(page)
		if (page === 'home') {
			window.scrollTo({ top: 0, behavior: 'smooth' })
		} else {
			window.scrollTo({ top: 0, behavior: 'instant' })
		}
	}

	return (
		<div className="flex flex-col gap-4">
			<Header nightMode={nightMode} onNavigate={navigateTo} />
			{currentPage === 'articles' ? (
				<Articles onNavigate={navigateTo} />
			) : currentPage === 'editor' ? (
				<ArticleEditorPage onNavigate={navigateTo} />
			) : (
				<>
					<Who />
					<Projects />
					<WorkExperience />
				</>
			)}

			<div className="hover:cursor-pointer"
				onClick={() => { setNightMode(!nightMode) }}>
				<div className={"w-0 h-0 top-0 right-0 absolute rotate-90 border-t-[0px] border-t-transparent border-b-[100px] border-b-transparent border-l-[100px]" + (nightMode ? " border-l-gray-600" : " border-l-yellow-100")} />
				{
					nightMode ?
					<div className="absolute top-4 right-4 text-2xl hover:scale-110 transition">
						🌑
					</div> :
					<div className="absolute top-4 right-4 text-2xl hover:scale-110 transition">
						🌕
					</div>
				}
			</div>

			<CookieConsent
				buttonText={t('cookie_consent_button')}
				style={{ background: "#374151", color: "#f1f1f1", borderRadius: "5px" }}
				buttonStyle={{ background: "#4B5563", color: "#f1f1f1", borderRadius: "5px" }}>
				{t('cookie_consent')}
			</CookieConsent>

		</div>
	)
}

export default App
