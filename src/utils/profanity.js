import leoProfanity from 'leo-profanity'

// Основной язык чата — русский, но английские слова тоже фильтруем
leoProfanity.loadDictionary('ru')
leoProfanity.add(leoProfanity.getDictionary('en'))

const cleanProfanity = (text) => leoProfanity.clean(text)

export default cleanProfanity
