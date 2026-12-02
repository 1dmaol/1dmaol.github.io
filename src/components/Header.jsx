import { useEffect, useState } from "react"
import { currentAboutHeight, currentProjectsHeight } from "../consts/sizes"
import { useTranslation } from "react-i18next"

export const Header = ({ nightMode, onNavigate }) => {

    const { t } = useTranslation()

    return (
        <header className="flex justify-between items-center md:left-20 md:right-20 md:px-8">
            <a href="https://1dmaol.github.io/">
                <img
                    className="rounded-full w-20 h-22 hover:scale-110 transition"
                    src={new URL('../assets/mepp.png', import.meta.url).href}
                    alt="logo" />
            </a>

            <nav className="flex flex-row gap-x-20 hidden md:flex">
                <a className="text-xl hover:scale-110 transition cursor-pointer font-[500]" onClick={() => onNavigate('home')}>{t('projects')}</a>
                {/*<a className="text-xl hover:scale-110 transition cursor-pointer font-[500]" onClick={() => onNavigate('articles')}>{t('articles_title')}</a>*/}
                <a className="text-xl hover:scale-110 transition cursor-pointer font-[500]" onClick={() => window.scrollTo({ top: currentAboutHeight, behavior: 'smooth' })}>{t('about')}</a>
            </nav>

        </header>
    )
}