import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import articlesData from '../data/articles/articles.json'
import { FiEdit2, FiSave, FiDownload, FiX, FiPlus, FiTrash2, FiArrowLeft, FiEye, FiCode, FiImage } from 'react-icons/fi'

const TOPICS = [
    { id: 'introduction', en: 'Introduction', es: 'Introducción', vl: 'Introducció' },
    { id: 'programming', en: 'Programming', es: 'Programación', vl: 'Programació' },
    { id: 'architecture', en: 'Architecture', es: 'Arquitectura', vl: 'Arquitectura' },
    { id: 'ai', en: 'AI', es: 'IA', vl: 'IA' },
    { id: 'career', en: 'Career', es: 'Carrera', vl: 'Carrera' }
]

const TopicSelect = ({ value, onChange }) => {
    const [customValue, setCustomValue] = useState(TOPICS.find(t => t.id === value) ? '' : value)
    const [isCustom, setIsCustom] = useState(!TOPICS.find(t => t.id === value))

    return (
        <div className="relative">
            <input
                type="text"
                list="topics-list"
                value={isCustom ? customValue : value}
                onChange={(e) => {
                    onChange(e.target.value)
                    setCustomValue(e.target.value)
                }}
                onFocus={() => setIsCustom(!TOPICS.find(t => t.id === value))}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
                placeholder="Select or type a topic..."
            />
            <datalist id="topics-list">
                {TOPICS.map(topic => (
                    <option key={topic.id} value={topic.id} />
                ))}
            </datalist>
        </div>
    )
}

const LANGUAGES = [
	{ id: 'en', name: 'English', flag: '🇬🇧' },
	{ id: 'es', name: 'Español', flag: '🇪🇸' },
	{ id: 'vl', name: 'Valencià', flag: '🇻🇫' }
]

const renderContent = (content) => {
	if (!content) return <p className="text-gray-400 italic">No content yet...</p>

	const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g
	const parts = []
	let lastIndex = 0
	let match

	while ((match = imageRegex.exec(content)) !== null) {
		if (match.index > lastIndex) {
			parts.push({ type: 'text', content: content.slice(lastIndex, match.index) })
		}
		parts.push({ type: 'image', alt: match[1], url: match[2] })
		lastIndex = imageRegex.lastIndex
	}

	if (lastIndex < content.length) {
		parts.push({ type: 'text', content: content.slice(lastIndex) })
	}

	return parts.map((part, idx) => {
		if (part.type === 'image') {
			return (
				<img key={idx} src={part.url} alt={part.alt} className="w-full h-48 object-cover rounded-lg my-4" />
			)
		}
		return part.content.split('\n').map((line, lineIdx) => {
			const key = `${idx}-${lineIdx}`
			if (line.startsWith('## ')) return <h2 key={key} className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-6 mb-3">{line.slice(3)}</h2>
			if (line.startsWith('# ')) return <h1 key={key} className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-6 mb-3">{line.slice(2)}</h1>
			if (line.startsWith('- ')) return <li key={key} className="ml-4 text-gray-600 dark:text-gray-300 list-disc">{line.slice(2)}</li>
			if (/^\d+\. /.test(line)) return <li key={key} className="ml-4 text-gray-600 dark:text-gray-300 font-semibold list-decimal">{line}</li>
			if (line.trim() === '') return <br key={key} />
			return <p key={key} className="text-gray-600 dark:text-gray-300 leading-relaxed mb-2">{line}</p>
		})
	})
}

const ArticleEditor = ({ article, lang, onSave, onDelete, onCancel }) => {
	const [editedArticle, setEditedArticle] = useState({ ...article })
	const [isSaving, setIsSaving] = useState(false)
	const [previewLang, setPreviewLang] = useState(lang)
	const [showPreview, setShowPreview] = useState(true)
	const [activeTab, setActiveTab] = useState('content')

	const handleChange = (field, value) => {
		if (field.includes('.')) {
			const [parent, child] = field.split('.')
			setEditedArticle(prev => ({
				...prev,
				[parent]: { ...prev[parent], [child]: value }
			}))
		} else {
			setEditedArticle(prev => ({ ...prev, [field]: value }))
		}
	}

	const handleSave = async () => {
		setIsSaving(true)
		await new Promise(resolve => setTimeout(resolve, 300))
		onSave(editedArticle)
		setIsSaving(false)
	}

	const getTopicLabel = (id) => TOPICS.find(t => t.id === id)?.[lang] || id

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
		>
			<div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="w-12 h-12 rounded-lg overflow-hidden bg-white/20">
						{editedArticle.image ? (
							<img src={editedArticle.image} alt="" className="w-full h-full object-cover" />
						) : (
							<div className="w-full h-full flex items-center justify-center">
								<FiImage className="text-white/50 text-xl" />
							</div>
						)}
					</div>
					<div>
						<h3 className="text-white font-bold">{editedArticle.title[lang] || 'Untitled'}</h3>
						<p className="text-white/70 text-sm">{editedArticle.topic}</p>
					</div>
				</div>
				<button
					onClick={onCancel}
					className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
				>
					<FiX size={20} />
				</button>
			</div>

			<div className="flex border-b border-gray-200 dark:border-gray-700">
				<button
					onClick={() => setActiveTab('content')}
					className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 ${activeTab === 'content' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
				>
					<FiEdit2 size={16} />
					Content
				</button>
				<button
					onClick={() => setActiveTab('details')}
					className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 ${activeTab === 'details' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
				>
					<FiCode size={16} />
					Details
				</button>
				<button
					onClick={() => setShowPreview(!showPreview)}
					className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 ${showPreview ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-b-2 border-green-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
				>
					<FiEye size={16} />
					Preview
				</button>
			</div>

			<div className="flex">
				<div className={`${showPreview ? 'w-1/2' : 'w-full'} p-6 ${activeTab === 'details' ? 'hidden' : ''}`}>
					<div className="flex items-center gap-2 mb-4">
						{LANGUAGES.map(l => (
							<button
								key={l.id}
								onClick={() => setPreviewLang(l.id)}
								className={`px-3 py-1 rounded-full text-sm flex items-center gap-1 ${previewLang === l.id ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}
							>
								{l.flag} {l.name}
							</button>
						))}
					</div>
					<textarea
						value={editedArticle.content[previewLang] || ''}
						onChange={(e) => handleChange(`content.${previewLang}`, e.target.value)}
						rows={12}
						className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-gray-800 dark:text-gray-100 font-mono text-sm border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
						placeholder="Write your content here... Use ## for headings, - for lists, ![alt](url) for images"
					/>
					<div className="mt-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
						<p className="text-xs text-blue-600 dark:text-blue-400">
							<strong>Tips:</strong> ## Heading, - List item, ![alt](image-url)
						</p>
					</div>
				</div>

				{activeTab === 'details' && (
					<div className="w-full p-6 space-y-4">
						<div className="grid grid-cols-2 gap-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Slug</label>
								<input
									type="text"
									value={editedArticle.slug}
									onChange={(e) => handleChange('slug', e.target.value)}
									className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Topic</label>
								<input
									type="text"
									list="topics-list"
									value={editedArticle.topic}
									onChange={(e) => handleChange('topic', e.target.value)}
									className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
									placeholder="Select or type a topic..."
								/>
								<datalist id="topics-list">
									{TOPICS.map(topic => (
										<option key={topic.id} value={topic.id} />
									))}
								</datalist>
							</div>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
							<input
								type="date"
								value={editedArticle.date}
								onChange={(e) => handleChange('date', e.target.value)}
								className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Image URL</label>
							<input
								type="text"
								value={editedArticle.image || ''}
								onChange={(e) => handleChange('image', e.target.value)}
								placeholder="https://..."
								className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tags (comma separated)</label>
							<input
								type="text"
								value={editedArticle.tags.join(', ')}
								onChange={(e) => handleChange('tags', e.target.value.split(',').map(t => t.trim()).filter(Boolean))}
								className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
							/>
						</div>

						<div className="pt-4 border-t border-gray-200 dark:border-gray-700">
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Titles by Language</label>
							<div className="space-y-2">
								{LANGUAGES.map(l => (
									<div key={l.id} className="flex items-center gap-2">
										<span className="text-sm w-16">{l.flag}</span>
										<input
											type="text"
											value={editedArticle.title[l.id] || ''}
											onChange={(e) => handleChange(`title.${l.id}`, e.target.value)}
											placeholder={`Title (${l.name})`}
											className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100 text-sm"
										/>
									</div>
								))}
							</div>
						</div>
					</div>
				)}

				{showPreview && activeTab !== 'details' && (
					<div className="w-1/2 border-l border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900 overflow-y-auto max-h-[500px]">
						<div className="sticky top-0 bg-gray-50 dark:bg-gray-900 pb-2 mb-2 border-b border-gray-200 dark:border-gray-700">
							<span className="text-xs font-semibold text-gray-500 uppercase">Preview: {LANGUAGES.find(l => l.id === previewLang)?.name}</span>
						</div>
						<div className="text-left">
							{renderContent(editedArticle.content[previewLang])}
						</div>
					</div>
				)}
			</div>

			<div className="px-6 py-4 bg-gray-50 dark:bg-gray-900 flex gap-2">
				<button
					onClick={handleSave}
					disabled={isSaving}
					className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-medium transition-colors"
				>
					<FiSave size={18} />
					{isSaving ? 'Saving...' : 'Save Changes'}
				</button>
				<button
					onClick={() => onDelete(article.id)}
					className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors"
				>
					<FiTrash2 size={18} />
				</button>
			</div>
		</motion.div>
	)
}

const ArticleEditorNew = ({ onSave, onCancel }) => {
	const [newArticle, setNewArticle] = useState({
		id: '',
		slug: '',
		title: { en: '', es: '', vl: '' },
		content: { en: '', es: '', vl: '' },
		topic: 'programming',
		date: new Date().toISOString().split('T')[0],
		author: 'Marc Oller Caballé',
		tags: [],
		image: ''
	})

	const [previewLang, setPreviewLang] = useState('en')
	const [activeTab, setActiveTab] = useState('content')

	const handleSave = () => {
		if (!newArticle.slug || !newArticle.title.en) {
			alert('Title (EN) and Slug are required')
			return
		}
		onSave({ ...newArticle, id: newArticle.slug + '-' + Date.now() })
	}

	const getTopicLabel = (id) => TOPICS.find(t => t.id === id)?.en || id

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
		>
			<div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 flex items-center justify-between">
				<h3 className="text-xl font-bold text-white">New Article</h3>
				<button
					onClick={onCancel}
					className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
				>
					<FiX size={20} />
				</button>
			</div>

			<div className="flex border-b border-gray-200 dark:border-gray-700">
				<button
					onClick={() => setActiveTab('content')}
					className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 ${activeTab === 'content' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
				>
					<FiEdit2 size={16} />
					Content
				</button>
				<button
					onClick={() => setActiveTab('details')}
					className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 ${activeTab === 'details' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
				>
					<FiCode size={16} />
					Details
				</button>
			</div>

			{activeTab === 'content' ? (
				<div className="p-6">
					<div className="flex items-center gap-2 mb-4">
						{LANGUAGES.map(l => (
							<button
								key={l.id}
								onClick={() => setPreviewLang(l.id)}
								className={`px-3 py-1 rounded-full text-sm flex items-center gap-1 ${previewLang === l.id ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}
							>
								{l.flag} {l.name}
							</button>
						))}
					</div>
					<textarea
						value={newArticle.content[previewLang] || ''}
						onChange={(e) => setNewArticle(prev => ({ ...prev, content: { ...prev.content, [previewLang]: e.target.value } }))}
						rows={10}
						className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-gray-800 dark:text-gray-100 font-mono text-sm border border-gray-200 dark:border-gray-700"
						placeholder="Write your content here..."
					/>
					<p className="text-xs text-gray-500 mt-2">Use ## for headings, - for lists, ![alt](url) for images</p>
				</div>
			) : (
				<div className="p-6 space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Slug *</label>
						<input
							type="text"
							value={newArticle.slug}
							onChange={(e) => setNewArticle(prev => ({ ...prev, slug: e.target.value }))}
							placeholder="my-article-slug"
							className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Topic</label>
						<input
							type="text"
							list="topics-list"
							value={newArticle.topic}
							onChange={(e) => setNewArticle(prev => ({ ...prev, topic: e.target.value }))}
							className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
							placeholder="Select or type a topic..."
						/>
						<datalist id="topics-list">
							{TOPICS.map(topic => (
								<option key={topic.id} value={topic.id} />
							))}
						</datalist>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Image URL</label>
						<input
							type="text"
							value={newArticle.image}
							onChange={(e) => setNewArticle(prev => ({ ...prev, image: e.target.value }))}
							placeholder="https://..."
							className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100"
						/>
					</div>
					<div className="pt-4 border-t border-gray-200 dark:border-gray-700">
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Titles</label>
						<div className="space-y-2">
							{LANGUAGES.map(l => (
								<div key={l.id} className="flex items-center gap-2">
									<span className="text-sm w-16">{l.flag}</span>
									<input
										type="text"
										value={newArticle.title[l.id] || ''}
										onChange={(e) => setNewArticle(prev => ({ ...prev, title: { ...prev.title, [l.id]: e.target.value } }))}
										placeholder={`Title (${l.name})`}
										className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg text-gray-800 dark:text-gray-100 text-sm"
									/>
								</div>
							))}
						</div>
					</div>
				</div>
			)}

			<div className="px-6 py-4 bg-gray-50 dark:bg-gray-900">
				<button
					onClick={handleSave}
					className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-colors"
				>
					<FiPlus size={18} />
					Create Article
				</button>
			</div>
		</motion.div>
	)
}

export const ArticleEditorPage = ({ onNavigate }) => {
	const [articles, setArticles] = useState([...articlesData])
	const [editingId, setEditingId] = useState(null)
	const [isCreating, setIsCreating] = useState(false)
	const [searchQuery, setSearchQuery] = useState('')

	const filteredArticles = articles.filter(a =>
		a.title.en?.toLowerCase().includes(searchQuery.toLowerCase()) ||
		a.topic.toLowerCase().includes(searchQuery.toLowerCase())
	)

	const handleSave = (updatedArticle) => {
		setArticles(prev => prev.map(a => a.id === updatedArticle.id ? updatedArticle : a))
		setEditingId(null)
	}

	const handleCreate = (newArticle) => {
		setArticles(prev => [...prev, { ...newArticle, id: newArticle.slug + '-' + Date.now() }])
		setIsCreating(false)
	}

	const handleDelete = (id) => {
		if (confirm('Are you sure you want to delete this article?')) {
			setArticles(prev => prev.filter(a => a.id !== id))
			if (editingId === id) setEditingId(null)
		}
	}

	const handleDownload = () => {
		const json = JSON.stringify(articles, null, 2)
		const blob = new Blob([json], { type: 'application/json' })
		const url = URL.createObjectURL(blob)
		const a = document.createElement('a')
		a.href = url
		a.download = 'articles.json'
		a.click()
		URL.revokeObjectURL(url)
	}

	return (
		<section className="w-full min-h-screen px-4 md:px-8">
			<div className="max-w-5xl mx-auto gap-2">
				<div>
					<h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Article Editor</h2>
					<p className="text-gray-500 dark:text-gray-400">Create and manage your articles</p>
				</div>

				<div className="flex gap-2 justify-center p-4">
					<button
						onClick={() => setIsCreating(true)}
						className="flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium shadow-lg transition-colors"
					>
						<FiPlus size={20} />
						New Article
					</button>
					<button
						onClick={handleDownload}
						className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-lg transition-colors"
					>
						<FiDownload size={20} />
						Export JSON
					</button>
				</div>

				<div className="mb-6">
					<input
						type="text"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder="Search articles..."
						className="w-full px-4 py-3 bg-white dark:bg-gray-800 rounded-xl text-gray-800 dark:text-gray-100 shadow-lg"
					/>
				</div>

				{isCreating && (
					<div className="mb-8">
						<ArticleEditorNew
							onSave={handleCreate}
							onCancel={() => setIsCreating(false)}
						/>
					</div>
				)}

				<div className="space-y-4">
					{filteredArticles.map(article => (
						editingId === article.id ? (
							<ArticleEditor
								key={article.id}
								article={article}
								lang="en"
								onSave={handleSave}
								onDelete={handleDelete}
								onCancel={() => setEditingId(null)}
							/>
						) : (
							<motion.div
								key={article.id}
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								className="bg-white dark:bg-gray-800 rounded-xl p-4 flex items-center justify-between shadow-lg hover:shadow-xl transition-shadow"
							>
								<div className="flex items-center gap-4">
									<div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700 shadow-inner">
										{article.image ? (
											<img src={article.image} alt="" className="w-full h-full object-cover" />
										) : (
											<div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600" />
										)}
									</div>
									<div>
										<h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">{article.title.en}</h3>
										<p className="text-sm text-gray-500">{article.topic} • {article.date} • {article.tags.length} tags</p>
									</div>
								</div>
								<button
									onClick={() => setEditingId(article.id)}
									className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
								>
									<FiEdit2 size={22} />
								</button>
							</motion.div>
						)
					))}
				</div>

				{filteredArticles.length === 0 && (
					<div className="text-center py-12">
						<p className="text-gray-500 dark:text-gray-400">No articles found.</p>
					</div>
				)}
			</div>
		</section>
	)
}