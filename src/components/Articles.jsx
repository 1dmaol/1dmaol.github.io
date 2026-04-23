import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import articlesData from '../data/articles/articles.json'
import { FiArrowLeft, FiCalendar, FiUser, FiTag, FiArchive, FiImage, FiShare2, FiLinkedin } from 'react-icons/fi'

const TOPICS = {
    introduction: { en: 'Introduction', es: 'Introducción', vl: 'Introducció' },
    programming: { en: 'Programming', es: 'Programación', vl: 'Programació' },
    architecture: { en: 'Architecture', es: 'Arquitectura', vl: 'Arquitectura' },
    ai: { en: 'AI', es: 'IA', vl: 'IA' },
    career: { en: 'Career', es: 'Carrera', vl: 'Carrera' }
}

const ArticleCard = ({ article, onClick, lang }) => {
    const topicLabel = TOPICS[article.topic]?.[lang] || article.topic

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            onClick={onClick}
            className="cursor-pointer bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group"
        >
            <div className="h-40 overflow-hidden bg-gray-200 dark:bg-gray-700">
                {article.image ? (
                    <img 
                        src={article.image} 
                        alt={article.title[lang]}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700">
                        <FiImage className="text-4xl text-white/50" />
                    </div>
                )}
            </div>
            <div className="p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider px-2 py-1 bg-blue-50 dark:bg-blue-900/30 rounded">
                        {topicLabel}
                    </span>
                    <span className="text-xs text-gray-400">{article.date}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {article.title[lang]}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                    <FiUser size={14} />
                    {article.author}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {article.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full flex items-center gap-1">
                            <FiTag size={10} />
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

const renderContent = (content, lang) => {
    const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g
    
    const parts = []
    let lastIndex = 0
    let match

    while ((match = imageRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
            parts.push({
                type: 'text',
                content: content.slice(lastIndex, match.index)
            })
        }
        parts.push({
            type: 'image',
            alt: match[1],
            url: match[2]
        })
        lastIndex = imageRegex.lastIndex
    }

    if (lastIndex < content.length) {
        parts.push({
            type: 'text',
            content: content.slice(lastIndex)
        })
    }

    return parts.map((part, idx) => {
        if (part.type === 'image') {
            return (
                <motion.img
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    src={part.url}
                    alt={part.alt}
                    className="w-full h-64 md:h-80 object-cover rounded-xl my-6"
                    loading="lazy"
                />
            )
        }

        return part.content.split('\n').map((line, lineIdx) => {
            const key = `${idx}-${lineIdx}`
            if (line.startsWith('## ')) {
                return <h2 key={key} className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-8 mb-4">{line.slice(3)}</h2>
            }
            if (line.startsWith('# ')) {
                return <h1 key={key} className="text-3xl font-bold text-gray-800 dark:text-gray-100 mt-8 mb-4">{line.slice(2)}</h1>
            }
            if (line.startsWith('- ')) {
                return <li key={key} className="ml-4 text-gray-600 dark:text-gray-300 list-disc">{line.slice(2)}</li>
            }
            if (/^\d+\. /.test(line)) {
                return <li key={key} className="ml-4 text-gray-600 dark:text-gray-300 font-semibold list-decimal">{line}</li>
            }
            if (line.trim() === '') {
                return <br key={key} />
            }
            return <p key={key} className="text-gray-600 dark:text-gray-300 leading-relaxed mb-3">{line}</p>
        })
    })
}

const ArticleContent = ({ article, lang, onBack }) => {
    const topicLabel = TOPICS[article.topic]?.[lang] || article.topic
    const [readingProgress, setReadingProgress] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY
            const docHeight = document.documentElement.scrollHeight - window.innerHeight
            const progress = (scrollTop / docHeight) * 100
            setReadingProgress(progress)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const title = `${article.title[lang]} - Marc Oller`
        document.title = title
        document.querySelector('meta[name="description"]')?.setAttribute('content', article.content[lang].slice(0, 200))
        document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
        document.querySelector('meta[property="og:description"]')?.setAttribute('content', article.content[lang].slice(0, 200))
        document.querySelector('meta[property="og:image"]')?.setAttribute('content', article.image || article.content[lang].match(/!\[.*?\]\((.*?)\)/)?.[1] || 'https://1dmaol.github.io/og-image.png')
        
        document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
        document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', article.content[lang].slice(0, 200))
        document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', article.image || article.content[lang].match(/!\[.*?\]\((.*?)\)/)?.[1] || 'https://1dmaol.github.io/og-image.png')
        
        return () => {
            document.title = 'Portfolio Marc Oller'
            document.querySelector('meta[name="description"]')?.setAttribute('content', 'Marc Oller - AI Engineer and Full-stack Developer. Portfolio with projects, articles and work experience.')
            document.querySelector('meta[property="og:title"]')?.setAttribute('content', 'Marc Oller - Portfolio')
            document.querySelector('meta[property="og:description"]')?.setAttribute('content', 'AI Engineer and Full-stack Developer. View my projects, articles and work experience.')
            document.querySelector('meta[property="og:image"]')?.setAttribute('content', 'https://1dmaol.github.io/og-image.png')
            document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', 'Marc Oller - Portfolio')
            document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', 'AI Engineer and Full-stack Developer. View my projects, articles and work experience.')
            document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', 'https://1dmaol.github.io/og-image.png')
        }
    }, [article, lang])

    const handleShareLinkedIn = () => {
        const url = encodeURIComponent(window.location.href)
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'width=600,height=500')
    }

    const handleShareNative = async () => {
        const shareData = {
            title: article.title[lang],
            text: article.content[lang].slice(0, 200),
            url: window.location.href
        }
        if (navigator.share) {
            try {
                await navigator.share(shareData)
            } catch (err) {
                console.log('Share cancelled')
            }
        } else {
            navigator.clipboard.writeText(window.location.href)
            alert('Link copied to clipboard!')
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl mx-auto relative"
        >
            <div className="fixed left-0 top-0 h-1 bg-blue-600 z-50 transition-all duration-300" style={{ width: `${readingProgress}%` }} />

            <button
                onClick={onBack}
                className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
                <FiArrowLeft size={20} />
                Back to articles
            </button>

            <article className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
                <div className="h-56 md:h-72 overflow-hidden bg-gray-200 dark:bg-gray-700">
                    {article.image ? (
                        <img 
                            src={article.image} 
                            alt={article.title[lang]}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700">
                            <FiImage className="text-6xl text-white/50" />
                        </div>
                    )}
                </div>

                <header className="p-8">
                    <div className="flex items-center justify-between mb-4">
                        <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full">
                            {topicLabel}
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={handleShareLinkedIn}
                                className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                                title="Share on LinkedIn"
                            >
                                <FiLinkedin size={18} />
                            </button>
                            <button
                                onClick={handleShareNative}
                                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 transition-colors"
                                title="Share"
                            >
                                <FiShare2 size={18} />
                            </button>
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4 leading-tight">
                        {article.title[lang]}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-gray-500 dark:text-gray-400 mb-6">
                        <span className="flex items-center gap-2">
                            <FiCalendar size={16} />
                            {article.date}
                        </span>
                        <span className="flex items-center gap-2">
                            <FiUser size={16} />
                            {article.author}
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2 pb-6 border-b border-gray-200 dark:border-gray-700">
                        {article.tags.map(tag => (
                            <span key={tag} className="text-sm bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full flex items-center gap-1">
                                <FiTag size={12} />
                                {tag}
                            </span>
                        ))}
                    </div>
                </header>

                <div className="px-8 pb-8">
                    <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed">
                        {renderContent(article.content[lang], lang)}
                    </div>
                </div>
            </article>

            <button
                onClick={onBack}
                className="mt-8 mb-12 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
                <FiArrowLeft size={20} />
                Back to articles
            </button>
        </motion.div>
    )
}

export const Articles = ({ onNavigate }) => {
    const { t, i18n } = useTranslation()
    const [selectedTopic, setSelectedTopic] = useState('all')
    const [selectedArticle, setSelectedArticle] = useState(null)

    const lang = i18n.language
    const articles = articlesData.sort((a, b) => new Date(b.date) - new Date(a.date))

    const topics = ['all', ...new Set(articles.map(a => a.topic))]

    const filteredArticles = selectedTopic === 'all'
        ? articles
        : articles.filter(a => a.topic === selectedTopic)

    useEffect(() => {
        const params = new URLSearchParams(window.location.search)
        const articleSlug = params.get('article')
        if (articleSlug) {
            const article = articles.find(a => a.slug === articleSlug)
            if (article) {
                setSelectedArticle(article)
            }
        }
    }, [])

    const handleArticleClick = (article) => {
        setSelectedArticle(article)
        const url = new URL(window.location.href)
        url.searchParams.set('article', article.slug)
        window.history.pushState({}, '', url)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handleBack = () => {
        setSelectedArticle(null)
        const url = new URL(window.location.href)
        url.searchParams.delete('article')
        window.history.pushState({}, '', url)
    }

    return (
        <section className="w-full min-h-screen py-16 px-4 md:px-8 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-5xl mx-auto">
                <AnimatePresence mode="wait">
                    {selectedArticle ? (
                        <ArticleContent
                            key="article-content"
                            article={selectedArticle}
                            lang={lang}
                            onBack={handleBack}
                        />
                    ) : (
                        <motion.div
                            key="articles-list"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-center mb-12"
                            >
                                <div className="flex items-center justify-center gap-3 mb-4">
                                    <FiArchive className="text-4xl text-blue-600 dark:text-blue-400" />
                                    <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100">
                                        {t('articles_title')}
                                    </h2>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 text-lg">
                                    {t('articles_subtitle')}
                                </p>
                            </motion.div>

                            <div className="flex flex-wrap gap-3 justify-center mb-10">
                                {topics.map(topic => (
                                    <button
                                        key={topic}
                                        onClick={() => setSelectedTopic(topic)}
                                        className={`px-4 py-2 rounded-full transition-all duration-300 ${
                                            selectedTopic === topic
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700'
                                        }`}
                                    >
                                        {topic === 'all'
                                            ? t('articles_all')
                                            : TOPICS[topic]?.[lang] || topic}
                                    </button>
                                ))}
                            </div>

                            <motion.div
                                layout
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                <AnimatePresence>
                                    {filteredArticles.map(article => (
                                        <ArticleCard
                                            key={article.id}
                                            article={article}
                                            lang={lang}
                                            onClick={() => handleArticleClick(article)}
                                        />
                                    ))}
                                </AnimatePresence>
                            </motion.div>

                            {filteredArticles.length === 0 && (
                                <p className="text-center text-gray-500 dark:text-gray-400 mt-12">
                                    {t('articles_empty')}
                                </p>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    )
}