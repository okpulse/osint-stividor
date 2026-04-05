
const LANG_STORAGE_KEY = 'osint-stividor-language';
const LANGUAGE_META = {
  ru: { locale: 'ru-RU', htmlLang: 'ru' },
  uk: { locale: 'uk-UA', htmlLang: 'uk' },
  en: { locale: 'en-US', htmlLang: 'en' },
};
const TAG_ICONS = [
  { value: '', label: '' },
  { value: 'tag', label: '' },
  { value: 'star', label: '' },
  { value: 'flag', label: '' },
  { value: 'search', label: '' },
  { value: 'file', label: '' },
  { value: 'link', label: '' },
  { value: 'user', label: '' },
  { value: 'users', label: '' },
  { value: 'image', label: '' },
  { value: 'pin', label: '' },
  { value: 'phone', label: '' },
  { value: 'mail', label: '' },
  { value: 'alert', label: '' },
  { value: 'lock', label: '' },
  { value: 'archive', label: '' },
  { value: 'clock', label: '' },
  { value: 'globe', label: '' },
  { value: 'key', label: '' },
];

const I18N = {
  ru: {
    languageLabel:'Язык', appTitle:'OSINT Stividor', projectsHeroTitle:'Управление проектами',
    projectsHeroSubtitle:'Создайте новый проект или откройте существующий',
    createProjectSection:'Создать проект', newProjectNamePlaceholder:'Название проекта', pickProjectFolder:'Указать папку проекта (необязательно)',
    pickProjectFolderTitle:'Выбрать папку для нового проекта', createProjectBtn:'Создать проект', createProjectBtnTitle:'Создать новый проект',
    openProjectSection:'Открыть проект', openProjectHint:'Выберите папку, в которой уже находится проект OSINT Stividor.', openProjectExtraHint:'- По умолчанию проекты сохраняются и хранятся в папке приложения, в каталоге projects. При необходимости вы можете назначить проекту любое место хранения.\n- Удаление из списка не приводит к полному удалению проекта и всех его файлов, удалённый из списка проект можно добавить повторно.\n- Полное удаление приведёт к удалению проекта из списка и безвозвратному удалению всех файлов проекта. Будьте внимательны!',
    openProjectBtn:'Открыть проект', openProjectBtnTitle:'Открыть существующий проект', recentProjects:'Недавние проекты',
    refresh:'Обновить', refreshRecentTitle:'Обновить список недавних проектов', projectDefaultTitle:'Проект', openProjectFolder:'Открыть папку проекта',
    openProjectFolderTitle:'Открыть папку текущего проекта', projectsBtn:'Проекты', projectsBtnTitle:'Вернуться к списку проектов',
    collapseTopPanelTitle:'Свернуть верхнюю панель', expandTopPanelTitle:'Развернуть верхнюю панель',
    entryTextPlaceholder:'Вставьте текст, ссылки, заметки по объекту исследования...', dropzoneLine1:'Перетащите файлы сюда', dropzoneLine2:'или нажмите для выбора',
    save:'Сохранить', saveEntryTitle:'Сохранить запись в журнал', clear:'Очистить', clearEntryTitle:'Очистить поле ввода и список файлов',
    tags:'Теги', openTagsTitle:'Открыть управление тегами', events:'События', projectJournal:'Журнал проекта', mainEntries:'Основные записи', mainEntriesTitle:'Показать основные записи',
    trash:'Корзина', trashTitle:'Показать корзину', colDate:'Дата и время', colText:'Текст', colLinks:'Ссылки', colNotes:'Заметки', colActions:'Действия',
    note:'Заметка', closeNoteTitle:'Закрыть окно заметки', saveNote:'Сохранить заметку', editEntry:'Изменить запись', closeEditTitle:'Закрыть окно редактирования',
    saveChanges:'Сохранить изменения', tagsWindowTitle:'Теги', closeTagsTitle:'Закрыть окно тегов', createTag:'Создать тег', tagNamePlaceholder:'Название тега', tagDescriptionPlaceholder:'Описание (необязательно)',
    tagColorLabel:'Цвет тега (необязательно)', tagIconLabel:'Иконка тега (необязательно)', saveTag:'Сохранить тег', saveTagChanges:'Сохранить изменения', cancelEdit:'Отменить редактирование',
    entryTags:'Теги записи', closeEntryTagsTitle:'Закрыть окно тегов записи', saveEntryTags:'Сохранить теги', createNew:'Создать новый', imagePreview:'Просмотр изображения',
    closeImagePreviewTitle:'Закрыть просмотр изображения', metadataTitle:'Метаданные файла', closeMetadataTitle:'Закрыть окно метаданных',
    noIcon:'Без иконки', tagLabel:'Метка', starLabel:'Звезда', flagLabel:'Флаг', searchLabel:'Лупа', fileLabel:'Документ', linkLabel:'Ссылка', userLabel:'Пользователь', usersLabel:'Организация', imageLabel:'Изображение', pinLabel:'Гео', phoneLabel:'Телефон', mailLabel:'Email', alertLabel:'Предупреждение', lockLabel:'Замок', archiveLabel:'Архив', clockLabel:'Время', globeLabel:'Глобус', keyLabel:'Ключ',
    filesAddedCount:'Добавлено файлов: {count}', kbShort:'КБ', removeFileFromListTitle:'Удалить файл из списка', removeFileAria:'Удалить файл', imageDefaultName:'Изображение', openImagePreviewTitle:'Открыть просмотр изображения',
    noTagsAssigned:'Теги не назначены', assignEntryTagsTitle:'Назначить теги записи', reset:'Сброс', trashEmpty:'Корзина пока пуста.', noEntriesYet:'Записей пока нет.', noEntriesForTag:'Для выбранного тега записей пока нет.',
    webArchiveTitle:'Web Archive', copyLinkTitle:'Копировать ссылку', linkCopied:'Ссылка скопирована в буфер.', notesOpenEditTitle:'Открыть и изменить заметку', notesAddTitle:'Добавить заметку',
    copyTextTitle:'Копировать только текст записи', entryTextCopied:'Текст записи скопирован в буфер.', expand:'Развернуть', dash:'—', restoreFromTrashTitle:'Восстановить запись из корзины', restore:'Восстановить',
    deleteForeverTitle:'Удалить запись навсегда', delete:'Удалить', editTextTitle:'Изменить текст записи', edit:'Изменить', moveToTrashTitle:'Переместить запись в корзину', openFileFolderTitle:'Открыть папку с файлом', open:'Открыть', showMetadataTitle:'Показать метаданные файла', metadataShort:'Meta', noColor:'Без цвета',
    tagsEmpty:'Теги ещё не созданы.', editTagTitle:'Редактировать тег', deleteTagTitle:'Удалить тег', createTagFirst:'Сначала создайте хотя бы один тег.',
    deleteTagConfirm:'Удалить тег "{name}"? Он будет снят со всех записей.', tagDeleted:'Тег удалён: {name}', specifyTagName:'Укажите название тега.', tagUpdated:'Тег обновлён: {name}', tagCreated:'Тег создан: {name}', entryTagsUpdated:'Теги обновлены для записи #{id}.',
    recentEmpty:'Список пока пуст.', openThisProjectTitle:'Открыть этот проект', removeRecentTitle:'Удалить проект только из списка недавних', deleteProjectFullTitle:'Удалить проект полностью вместе со всеми файлами', removeFromList:'Удалить из списка', deleteFully:'Удалить полностью',
    projectOpened:'Открыт проект: {name}', projectRemovedRecent:'Проект удалён из недавних: {name}', deleteProjectConfirm:'Удалить проект "{name}" полностью вместе со всеми файлами?', projectDeletedFull:'Проект удалён полностью: {name}',
    specifyProjectName:'Укажите название проекта.', projectCreated:'Проект создан: {name}', chooseProjectFolderTitle:'Выберите папку проекта OSINT Stividor', projectOpenedPath:'Проект открыт: {path}', projectFolderPrefix:'Папка: {path}', chooseProjectFolderBtn:'Указать папку проекта (необязательно)', chooseParentFolderTitle:'Выберите папку для нового проекта', filesAddedToEntry:'К записи добавлено файлов: {count}', projectFolderOpened:'Папка проекта открыта в файловом менеджере.', movedToTrash:'Запись #{id} перемещена в корзину.', restoredEntry:'Запись #{id} восстановлена.', deleteEntryConfirm:'Удалить запись #{id} навсегда?', deletedForever:'Запись #{id} удалена навсегда.', noteUpdated:'Заметка обновлена для записи #{id}.', entryTextUpdated:'Текст записи #{id} обновлён.', fileMetadata:'Метаданные файла', selectedFileFolderOpened:'Открыта папка с выбранным файлом.', webArchiveOpened:'Открыт web.archive для сохранения ссылки.', addTextOrFiles:'Добавьте текст или файлы перед сохранением.', entrySaved:'Запись успешно сохранена.', composerCleared:'Поле ввода очищено.', textCopied:'Текст скопирован в буфер.', saveNoteTitle:'Сохранить заметку', saveChangesTitle:'Сохранить изменения', imageToolsCrop:'Обрезать', imageToolsApplyCrop:'Применить', imageToolsCancelCrop:'Сбросить', imageToolsRotateLeft:'⟲ 90°', imageToolsRotateRight:'⟳ 90°', imageToolsZoomIn:'Увеличить', imageToolsZoomOut:'Уменьшить', imageToolsReset:'Сбросить', imageToolPan:'Перемещение', imageToolLine:'Линия', imageToolArrow:'Стрелка', imageToolCircle:'Круг', imageToolColor:'Цвет', imageToolThickness:'Толщина', imageDeleteShape:'Удалить', imageUndo:'Отменить', imageSaveAsNew:'Сохранить как новое', imageReplaceCurrent:'Изменить текущее', imageUnsavedChanges:'Есть несохранённые изменения', imageMetaMore:'Подробнее', imageMetaLess:'Скрыть', imageMetaFilename:'Файл', imageMetaFormat:'Формат', imageMetaSize:'Размер', imageMetaResolution:'Размеры', imageMetaAdded:'Добавлено', imageMetaExif:'EXIF', imageMetaYes:'Да', imageMetaNo:'Нет', imageSavedNew:'Изменённое изображение сохранено как новая запись.', imageReplacedCurrent:'Текущее изображение заменено.', imageReplaceConfirm:'Изменённое изображение заменит текущее. Оригинальный файл будет удалён. Продолжить?', videoPreview:'Просмотр видео', closeVideoPreviewTitle:'Закрыть просмотр видео', videoSaveFrame:'Сохранить кадр', videoShotLogTitle:'Снимки кадров', unsupported:'Файл сохранён, но встроенный плеер не поддерживает данный формат или кодек.', videoView:'Просмотр видео', frameShots:'Снимки кадров', saveFrame:'Сохранить кадр', playTitle:'Воспроизвести / Пауза', more:'Подробнее', less:'Скрыть', unsupported:'Формат или кодек видео не поддерживается встроенным плеером.', videoFrameSaved:'Кадр из видео сохранён как новая запись.', videoFrameSaveFailed:'Не удалось сохранить текущий кадр.', uploadWait:'Загрузка файла. Ожидайте...', saving:'Сохранение...', confirmTitle:'Подтвердите действие', confirmYes:'Подтвердить', confirmNo:'Отмена', videoRotateLeftTitle:'Повернуть влево', videoRotateRightTitle:'Повернуть вправо'
  },
  uk: {
    languageLabel:'Мова', appTitle:'OSINT Stividor', projectsHeroTitle:'Керування проєктами', projectsHeroSubtitle:'Створіть новий проєкт або відкрийте наявний',
    createProjectSection:'Створити проєкт', newProjectNamePlaceholder:'Назва проєкту', pickProjectFolder:'Вказати папку проєкту (необов’язково)', pickProjectFolderTitle:'Вибрати папку для нового проєкту', createProjectBtn:'Створити проєкт', createProjectBtnTitle:'Створити новий проєкт',
    openProjectSection:'Відкрити проєкт', openProjectHint:'Виберіть папку, у якій уже знаходиться проєкт OSINT Stividor.', openProjectExtraHint:'- За замовчуванням проєкти зберігаються у папці програми, у каталозі projects. За потреби ви можете призначити проєкту будь-яке місце зберігання.\n- Видалення зі списку не призводить до повного видалення проєкту та всіх його файлів, видалений зі списку проєкт можна додати повторно.\n- Повне видалення призведе до видалення проєкту зі списку та безповоротного видалення всіх файлів проєкту. Будьте уважні!', openProjectBtn:'Відкрити проєкт', openProjectBtnTitle:'Відкрити наявний проєкт', recentProjects:'Нещодавні проєкти', refresh:'Оновити', refreshRecentTitle:'Оновити список нещодавніх проєктів', projectDefaultTitle:'Проєкт', openProjectFolder:'Відкрити папку проєкту', openProjectFolderTitle:'Відкрити папку поточного проєкту', projectsBtn:'Проєкти', projectsBtnTitle:'Повернутися до списку проєктів', collapseTopPanelTitle:'Згорнути верхню панель', expandTopPanelTitle:'Розгорнути верхню панель', entryTextPlaceholder:'Вставте текст, посилання, нотатки щодо об’єкта дослідження...', dropzoneLine1:'Перетягніть файли сюди', dropzoneLine2:'або натисніть для вибору', save:'Зберегти', saveEntryTitle:'Зберегти запис у журналі', clear:'Очистити', clearEntryTitle:'Очистити поле введення та список файлів', tags:'Теги', openTagsTitle:'Відкрити керування тегами', events:'Події', projectJournal:'Журнал проекту', mainEntries:'Основні записи', mainEntriesTitle:'Показати основні записи', trash:'Кошик', trashTitle:'Показати кошик', colDate:'Дата і час', colText:'Текст', colLinks:'Посилання', colNotes:'Нотатки', colActions:'Дії', note:'Нотатка', closeNoteTitle:'Закрити вікно нотатки', saveNote:'Зберегти нотатку', editEntry:'Змінити запис', closeEditTitle:'Закрити вікно редагування', saveChanges:'Зберегти зміни', tagsWindowTitle:'Теги', closeTagsTitle:'Закрити вікно тегів', createTag:'Створити тег', tagNamePlaceholder:'Назва тега', tagDescriptionPlaceholder:'Опис (необов’язково)', tagColorLabel:'Колір тега (необов’язково)', tagIconLabel:'Іконка тега (необов’язково)', saveTag:'Зберегти тег', saveTagChanges:'Зберегти зміни', cancelEdit:'Скасувати редагування', entryTags:'Теги запису', closeEntryTagsTitle:'Закрити вікно тегів запису', saveEntryTags:'Зберегти теги', createNew:'Створити новий', imagePreview:'Перегляд зображення', closeImagePreviewTitle:'Закрити перегляд зображення', metadataTitle:'Метадані файлу', closeMetadataTitle:'Закрити вікно метаданих', noIcon:'Без іконки', tagLabel:'Мітка', starLabel:'Зірка', flagLabel:'Прапор', searchLabel:'Лупа', fileLabel:'Документ', linkLabel:'Посилання', userLabel:'Користувач', usersLabel:'Організація', imageLabel:'Зображення', pinLabel:'Гео', phoneLabel:'Телефон', mailLabel:'Email', alertLabel:'Попередження', lockLabel:'Замок', archiveLabel:'Архів', clockLabel:'Час', globeLabel:'Глобус', keyLabel:'Ключ', filesAddedCount:'Додано файлів: {count}', kbShort:'КБ', removeFileFromListTitle:'Видалити файл зі списку', removeFileAria:'Видалити файл', imageDefaultName:'Зображення', openImagePreviewTitle:'Відкрити перегляд зображення', noTagsAssigned:'Теги не призначені', assignEntryTagsTitle:'Призначити теги запису', reset:'Скинути', trashEmpty:'Кошик поки порожній.', noEntriesYet:'Записів поки немає.', noEntriesForTag:'Для вибраного тега записів поки немає.', webArchiveTitle:'Web Archive', copyLinkTitle:'Копіювати посилання', linkCopied:'Посилання скопійовано до буфера.', notesOpenEditTitle:'Відкрити й змінити нотатку', notesAddTitle:'Додати нотатку', copyTextTitle:'Копіювати лише текст запису', entryTextCopied:'Текст запису скопійовано до буфера.', expand:'Розгорнути', dash:'—', restoreFromTrashTitle:'Відновити запис із кошика', restore:'Відновити', deleteForeverTitle:'Видалити запис назавжди', delete:'Видалити', editTextTitle:'Змінити текст запису', edit:'Змінити', moveToTrashTitle:'Перемістити запис до кошика', openFileFolderTitle:'Відкрити папку з файлом', open:'Відкрити', showMetadataTitle:'Показати метадані файлу', metadataShort:'Meta', noColor:'Без кольору', tagsEmpty:'Теги ще не створені.', editTagTitle:'Редагувати тег', deleteTagTitle:'Видалити тег', createTagFirst:'Спочатку створіть хоча б один тег.', deleteTagConfirm:'Видалити тег "{name}"? Його буде знято з усіх записів.', tagDeleted:'Тег видалено: {name}', specifyTagName:'Вкажіть назву тега.', tagUpdated:'Тег оновлено: {name}', tagCreated:'Тег створено: {name}', entryTagsUpdated:'Теги оновлено для запису #{id}.', recentEmpty:'Список поки порожній.', openThisProjectTitle:'Відкрити цей проєкт', removeRecentTitle:'Видалити проєкт лише зі списку нещодавніх', deleteProjectFullTitle:'Видалити проєкт повністю разом з усіма файлами', removeFromList:'Видалити зі списку', deleteFully:'Видалити повністю', projectOpened:'Відкрито проєкт: {name}', projectRemovedRecent:'Проєкт видалено з нещодавніх: {name}', deleteProjectConfirm:'Видалити проєкт "{name}" повністю разом з усіма файлами?', projectDeletedFull:'Проєкт видалено повністю: {name}', specifyProjectName:'Вкажіть назву проєкту.', projectCreated:'Проєкт створено: {name}', chooseProjectFolderTitle:'Виберіть папку проєкту OSINT Stividor', projectOpenedPath:'Проєкт відкрито: {path}', projectFolderPrefix:'Папка: {path}', chooseProjectFolderBtn:'Вказати папку проєкту (необов’язково)', chooseParentFolderTitle:'Виберіть папку для нового проєкту', filesAddedToEntry:'До запису додано файлів: {count}', projectFolderOpened:'Папку проєкту відкрито у файловому менеджері.', movedToTrash:'Запис #{id} переміщено до кошика.', restoredEntry:'Запис #{id} відновлено.', deleteEntryConfirm:'Видалити запис #{id} назавжди?', deletedForever:'Запис #{id} видалено назавжди.', noteUpdated:'Нотатку оновлено для запису #{id}.', entryTextUpdated:'Текст запису #{id} оновлено.', fileMetadata:'Метадані файлу', selectedFileFolderOpened:'Відкрито папку з вибраним файлом.', webArchiveOpened:'Відкрито web.archive для збереження посилання.', addTextOrFiles:'Додайте текст або файли перед збереженням.', entrySaved:'Запис успішно збережено.', composerCleared:'Поле введення очищено.', textCopied:'Текст скопійовано до буфера.', saveNoteTitle:'Зберегти нотатку', saveChangesTitle:'Зберегти зміни', imageToolsCrop:'Обрізати', imageToolsApplyCrop:'Застосувати', imageToolsCancelCrop:'Скинути', imageToolsRotateLeft:'⟲ 90°', imageToolsRotateRight:'⟳ 90°', imageToolsZoomIn:'Збільшити', imageToolsZoomOut:'Зменшити', imageToolsReset:'Скинути', imageToolPan:'Переміщення', imageToolLine:'Лінія', imageToolArrow:'Стрілка', imageToolCircle:'Коло', imageToolColor:'Колір', imageToolThickness:'Товщина', imageDeleteShape:'Видалити', imageUndo:'Скасувати', imageSaveAsNew:'Зберегти як нове', imageReplaceCurrent:'Змінити поточне', imageUnsavedChanges:'Є незбережені зміни', imageMetaMore:'Докладніше', imageMetaLess:'Сховати', imageMetaFilename:'Файл', imageMetaFormat:'Формат', imageMetaSize:'Розмір', imageMetaResolution:'Роздільність', imageMetaAdded:'Додано', imageMetaExif:'EXIF', imageMetaYes:'Так', imageMetaNo:'Ні', imageSavedNew:'Змінене зображення збережено як новий запис.', imageReplacedCurrent:'Поточне зображення замінено.', imageReplaceConfirm:'Змінене зображення замінить поточне. Оригінальний файл буде видалено. Продовжити?', videoPreview:'Перегляд відео', closeVideoPreviewTitle:'Закрити перегляд відео', videoSaveFrame:'Зберегти кадр', videoShotLogTitle:'Знімки кадрів', unsupported:'Файл збережено, але вбудований плеєр не підтримує цей формат або кодек.', videoView:'Перегляд відео', frameShots:'Знімки кадрів', saveFrame:'Зберегти кадр', playTitle:'Відтворити / Пауза', more:'Докладніше', less:'Сховати', unsupported:'Формат або кодек відео не підтримується вбудованим плеєром.', videoFrameSaved:'Кадр з відео збережено як новий запис.', videoFrameSaveFailed:'Не вдалося зберегти поточний кадр.', uploadWait:'Завантаження файлу. Зачекайте...', saving:'Збереження...', confirmTitle:'Підтвердьте дію', confirmYes:'Підтвердити', confirmNo:'Скасувати', videoRotateLeftTitle:'Повернути ліворуч', videoRotateRightTitle:'Повернути праворуч'
  },
  en: {
    languageLabel:'Language', appTitle:'OSINT Stividor', projectsHeroTitle:'Project management', projectsHeroSubtitle:'Create a new project or open an existing one',
    createProjectSection:'Create project', newProjectNamePlaceholder:'Project name', pickProjectFolder:'Choose project folder (optional)', pickProjectFolderTitle:'Choose a folder for the new project', createProjectBtn:'Create project', createProjectBtnTitle:'Create a new project',
    openProjectSection:'Open project', openProjectHint:'Choose a folder that already contains an OSINT Stividor project.', openProjectExtraHint:'- By default, projects are created and stored inside the application folder, in the projects directory. If needed, you can assign any storage location to a project.\n- Removing a project from the list does not fully delete the project or its files; a removed project can be added again later.\n- Full deletion removes the project from the list and permanently deletes all project files. Be careful!', openProjectBtn:'Open project', openProjectBtnTitle:'Open an existing project', recentProjects:'Recent projects', refresh:'Refresh', refreshRecentTitle:'Refresh the recent projects list', projectDefaultTitle:'Project', openProjectFolder:'Open project folder', openProjectFolderTitle:'Open the current project folder', projectsBtn:'Projects', projectsBtnTitle:'Return to the project list', collapseTopPanelTitle:'Collapse top panel', expandTopPanelTitle:'Expand top panel', entryTextPlaceholder:'Paste text, links, and research notes here...', dropzoneLine1:'Drop files here', dropzoneLine2:'or click to choose', save:'Save', saveEntryTitle:'Save entry to the journal', clear:'Clear', clearEntryTitle:'Clear the input field and file list', tags:'Tags', openTagsTitle:'Open tag management', events:'Events', projectJournal:'Project journal', mainEntries:'Main entries', mainEntriesTitle:'Show main entries', trash:'Trash', trashTitle:'Show trash', colDate:'Date and time', colText:'Text', colLinks:'Links', colNotes:'Notes', colActions:'Actions', note:'Note', closeNoteTitle:'Close note window', saveNote:'Save note', editEntry:'Edit entry', closeEditTitle:'Close edit window', saveChanges:'Save changes', tagsWindowTitle:'Tags', closeTagsTitle:'Close tags window', createTag:'Create tag', tagNamePlaceholder:'Tag name', tagDescriptionPlaceholder:'Description (optional)', tagColorLabel:'Tag color (optional)', tagIconLabel:'Tag icon (optional)', saveTag:'Save tag', saveTagChanges:'Save changes', cancelEdit:'Cancel editing', entryTags:'Entry tags', closeEntryTagsTitle:'Close entry tags window', saveEntryTags:'Save tags', createNew:'Create new', imagePreview:'Image preview', closeImagePreviewTitle:'Close image preview', metadataTitle:'File metadata', closeMetadataTitle:'Close metadata window', noIcon:'No icon', tagLabel:'Tag', starLabel:'Star', flagLabel:'Flag', searchLabel:'Search', fileLabel:'Document', linkLabel:'Link', userLabel:'User', usersLabel:'Organization', imageLabel:'Image', pinLabel:'Geo', phoneLabel:'Phone', mailLabel:'Email', alertLabel:'Alert', lockLabel:'Lock', archiveLabel:'Archive', clockLabel:'Time', globeLabel:'Globe', keyLabel:'Key', filesAddedCount:'Files added: {count}', kbShort:'KB', removeFileFromListTitle:'Remove file from list', removeFileAria:'Remove file', imageDefaultName:'Image', openImagePreviewTitle:'Open image preview', noTagsAssigned:'No tags assigned', assignEntryTagsTitle:'Assign tags to entry', reset:'Reset', trashEmpty:'Trash is empty for now.', noEntriesYet:'No entries yet.', noEntriesForTag:'No entries for the selected tag yet.', webArchiveTitle:'Web Archive', copyLinkTitle:'Copy link', linkCopied:'Link copied to clipboard.', notesOpenEditTitle:'Open and edit note', notesAddTitle:'Add note', copyTextTitle:'Copy entry text only', entryTextCopied:'Entry text copied to clipboard.', expand:'Expand', dash:'—', restoreFromTrashTitle:'Restore entry from trash', restore:'Restore', deleteForeverTitle:'Delete entry permanently', delete:'Delete', editTextTitle:'Edit entry text', edit:'Edit', moveToTrashTitle:'Move entry to trash', openFileFolderTitle:'Open containing folder', open:'Open', showMetadataTitle:'Show file metadata', metadataShort:'Meta', noColor:'No color', tagsEmpty:'No tags created yet.', editTagTitle:'Edit tag', deleteTagTitle:'Delete tag', createTagFirst:'Create at least one tag first.', deleteTagConfirm:'Delete tag "{name}"? It will be removed from all entries.', tagDeleted:'Tag deleted: {name}', specifyTagName:'Enter a tag name.', tagUpdated:'Tag updated: {name}', tagCreated:'Tag created: {name}', entryTagsUpdated:'Tags updated for entry #{id}.', recentEmpty:'The list is empty for now.', openThisProjectTitle:'Open this project', removeRecentTitle:'Remove project from recent list only', deleteProjectFullTitle:'Delete project completely with all files', removeFromList:'Remove from list', deleteFully:'Delete completely', projectOpened:'Project opened: {name}', projectRemovedRecent:'Project removed from recent: {name}', deleteProjectConfirm:'Delete project "{name}" completely with all files?', projectDeletedFull:'Project deleted completely: {name}', specifyProjectName:'Enter a project name.', projectCreated:'Project created: {name}', chooseProjectFolderTitle:'Choose the OSINT Stividor project folder', projectOpenedPath:'Project opened: {path}', projectFolderPrefix:'Folder: {path}', chooseProjectFolderBtn:'Choose project folder (optional)', chooseParentFolderTitle:'Choose a folder for the new project', filesAddedToEntry:'Files added to entry: {count}', projectFolderOpened:'Project folder opened in the file manager.', movedToTrash:'Entry #{id} moved to trash.', restoredEntry:'Entry #{id} restored.', deleteEntryConfirm:'Delete entry #{id} permanently?', deletedForever:'Entry #{id} deleted permanently.', noteUpdated:'Note updated for entry #{id}.', entryTextUpdated:'Entry text #{id} updated.', fileMetadata:'File metadata', selectedFileFolderOpened:'The folder with the selected file has been opened.', webArchiveOpened:'web.archive opened to save the link.', addTextOrFiles:'Add text or files before saving.', entrySaved:'Entry saved successfully.', composerCleared:'Input field cleared.', textCopied:'Text copied to clipboard.', saveNoteTitle:'Save note', saveChangesTitle:'Save changes', imageToolsCrop:'Crop', imageToolsApplyCrop:'Apply', imageToolsCancelCrop:'Reset', imageToolsRotateLeft:'⟲ 90°', imageToolsRotateRight:'⟳ 90°', imageToolsZoomIn:'Zoom in', imageToolsZoomOut:'Zoom out', imageToolsReset:'Reset', imageToolPan:'Pan', imageToolLine:'Line', imageToolArrow:'Arrow', imageToolCircle:'Circle', imageToolColor:'Color', imageToolThickness:'Thickness', imageDeleteShape:'Delete', imageUndo:'Undo', imageSaveAsNew:'Save as new', imageReplaceCurrent:'Replace current', imageUnsavedChanges:'Unsaved changes', imageMetaMore:'More details', imageMetaLess:'Hide', imageMetaFilename:'File', imageMetaFormat:'Format', imageMetaSize:'Size', imageMetaResolution:'Resolution', imageMetaAdded:'Added', imageMetaExif:'EXIF', imageMetaYes:'Yes', imageMetaNo:'No', imageSavedNew:'The edited image was saved as a new entry.', imageReplacedCurrent:'The current image was replaced.', imageReplaceConfirm:'The edited image will replace the current file. The original file will be deleted. Continue?', videoPreview:'Video preview', closeVideoPreviewTitle:'Close video preview', videoSaveFrame:'Save frame', videoShotLogTitle:'Frame captures', unsupported:'The file is saved, but the built-in player does not support this format or codec.', videoView:'Video viewer', frameShots:'Frame shots', saveFrame:'Save frame', playTitle:'Play / Pause', more:'More details', less:'Hide', unsupported:'The video format or codec is not supported by the built-in player.', videoFrameSaved:'The video frame was saved as a new entry.', videoFrameSaveFailed:'Could not save the current frame.', uploadWait:'Uploading file. Please wait...', saving:'Saving...', confirmTitle:'Confirm action', confirmYes:'Confirm', confirmNo:'Cancel', videoRotateLeftTitle:'Rotate left', videoRotateRightTitle:'Rotate right'
  }
};

Object.assign(I18N.ru, { favoriteFilterLabel:'Важное', favoriteFilterTitle:'Показать только важные записи', favoriteToggleAddTitle:'Добавить в важное', favoriteToggleRemoveTitle:'Убрать из важного', noEntriesForFavorite:'Важных записей пока нет.', emptyTrash:'Удалить всё', emptyTrashTitle:'Полностью очистить корзину', emptyTrashConfirm:'Удалить все записи из корзины навсегда?', trashEmptied:'Корзина полностью очищена.' });
Object.assign(I18N.uk, { favoriteFilterLabel:'Важливе', favoriteFilterTitle:'Показати лише важливі записи', favoriteToggleAddTitle:'Додати у важливе', favoriteToggleRemoveTitle:'Прибрати з важливого', noEntriesForFavorite:'Важливих записів поки немає.', emptyTrash:'Видалити все', emptyTrashTitle:'Повністю очистити кошик', emptyTrashConfirm:'Видалити всі записи з кошика назавжди?', trashEmptied:'Кошик повністю очищено.' });
Object.assign(I18N.en, { favoriteFilterLabel:'Important', favoriteFilterTitle:'Show important entries only', favoriteToggleAddTitle:'Mark as important', favoriteToggleRemoveTitle:'Remove from important', noEntriesForFavorite:'No important entries yet.', emptyTrash:'Delete all', emptyTrashTitle:'Permanently empty trash', emptyTrashConfirm:'Delete all entries from trash permanently?', trashEmptied:'Trash emptied completely.' });
Object.assign(I18N.ru, {
  tasks:'Задачи', taskList:'Список задач', taskListTitle:'Показать список задач', closeTasksTitle:'Закрыть окно задач', addTask:'Добавить', addProjectTask:'Добавить', markAllTasks:'Отметить все', deleteAllTasks:'Удалить все', deleteAllTasksConfirm:'Удалить все задачи?', deleteAllProjectTasksConfirm:'Удалить все задачи проекта?', taskColText:'Текст', taskDoneTitle:'Отметить задачу выполненной', taskUndoneTitle:'Снять отметку выполнения', taskImportantTitle:'Сделать задачу важной', taskNormalTitle:'Сделать задачу обычной', taskDeleteTitle:'Удалить задачу', taskCreated:'Задача добавлена.', taskDeleted:'Задача удалена.', tasksCleared:'Все задачи удалены.', projectTasksCleared:'Все задачи проекта удалены.', taskSaved:'Задача обновлена.', taskAllDone:'Состояние всех задач обновлено.', taskStatsTotal:'Всего задач', taskStatsImportant:'Важных', taskStatsDone:'Выполнено', taskStatsLeft:'Осталось', tasksByEntries:'Задачи по записям', projectTasks:'Задачи проекта', noTasksYet:'Задач нет. Начните создавать задачи', tasksForEntryTitle:'Задачи запись №{number}', taskPlaceholder:'Введите описание задачи', taskJumpToEntry:'Перейти к записи #{number}', taskListModeTitle:'Режим списка задач'
});
Object.assign(I18N.uk, {
  tasks:'Задачі', taskList:'Список задач', taskListTitle:'Показати список задач', closeTasksTitle:'Закрити вікно задач', addTask:'Додати', addProjectTask:'Додати', markAllTasks:'Позначити все', deleteAllTasks:'Видалити все', deleteAllTasksConfirm:'Видалити всі задачі?', deleteAllProjectTasksConfirm:'Видалити всі задачі проєкту?', taskColText:'Текст', taskDoneTitle:'Позначити задачу виконаною', taskUndoneTitle:'Зняти позначку виконання', taskImportantTitle:'Зробити задачу важливою', taskNormalTitle:'Зробити задачу звичайною', taskDeleteTitle:'Видалити задачу', taskCreated:'Задачу додано.', taskDeleted:'Задачу видалено.', tasksCleared:'Усі задачі видалено.', projectTasksCleared:'Усі задачі проєкту видалено.', taskSaved:'Задачу оновлено.', taskAllDone:'Стан усіх задач оновлено.', taskStatsTotal:'Усього задач', taskStatsImportant:'Важливих', taskStatsDone:'Виконано', taskStatsLeft:'Залишилось', tasksByEntries:'Задачі за записами', projectTasks:'Задачі проєкту', noTasksYet:'Задач немає. Почніть створювати задачі', tasksForEntryTitle:'Задачі запис №{number}', taskPlaceholder:'Введіть опис задачі', taskJumpToEntry:'Перейти до запису #{number}', taskListModeTitle:'Режим списку задач'
});
Object.assign(I18N.en, {
  tasks:'Tasks', taskList:'Task list', taskListTitle:'Show task list', closeTasksTitle:'Close tasks window', addTask:'Add', addProjectTask:'Add', markAllTasks:'Mark all', deleteAllTasks:'Delete all', deleteAllTasksConfirm:'Delete all tasks?', deleteAllProjectTasksConfirm:'Delete all project tasks?', taskColText:'Text', taskDoneTitle:'Mark task as done', taskUndoneTitle:'Unmark task as done', taskImportantTitle:'Mark task as important', taskNormalTitle:'Make task normal', taskDeleteTitle:'Delete task', taskCreated:'Task added.', taskDeleted:'Task deleted.', tasksCleared:'All tasks deleted.', projectTasksCleared:'All project tasks deleted.', taskSaved:'Task updated.', taskAllDone:'All task states updated.', taskStatsTotal:'Total tasks', taskStatsImportant:'Important', taskStatsDone:'Done', taskStatsLeft:'Left', tasksByEntries:'Tasks by entries', projectTasks:'Project tasks', noTasksYet:'No tasks yet. Start creating tasks', tasksForEntryTitle:'Tasks entry #{number}', taskPlaceholder:'Enter task description', taskJumpToEntry:'Go to entry #{number}', taskListModeTitle:'Task list mode'
});
Object.assign(I18N.ru, {
  relations:'Связи', openRelationsTitle:'Открыть связи записи', relationsWindowTitle:'Связи записи', closeRelationsTitle:'Закрыть окно связей', relationFiltersTitle:'Фильтры связей', relationColEntry:'Запись', relationColTag:'Тег', relationColText:'Текст', relationColFile:'Файл', relationNoFile:'—', relationSelfDisabled:'Нельзя связать запись саму с собой', relationsUpdated:'Связи обновлены для записи #{id}.', noRelationsCandidates:'Подходящих записей не найдено.', relationJumpToEntry:'Перейти к записи #{number}', graph:'Граф связей', graphTitle:'Граф связей', graphTitleButton:'Показать граф связей', graphEmpty:'Связей пока нет. Начните связывать записи между собой.', graphZoom:'Масштаб', graphSidebarEmpty:'Выберите сущность на графе.', graphNodeTitle:'Название на графе', graphNodeTitlePlaceholder:'Введите название', graphNodeInfo:'Информация о записи', graphSaveTitle:'Сохранить название', graphUpdated:'Данные узла графа обновлены для записи #{id}.', graphLinks:'Ссылки', graphFiles:'Файлы', graphNoSelection:'Выберите запись на графе', graphOpenTasks:'Задачи', graphOpenNote:'Заметка', graphOpenTags:'Тэги', graphEditEntry:'Изменить', graphDeleteEntry:'Удалить', graphOpenRelations:'Связи', graphResetView:'Сбросить расположение графа', graphScreenshot:'Скриншот графа', graphExpand:'Развернуть граф', graphCollapse:'Свернуть граф', graphResetDone:'Расположение графа сброшено.', graphScreenshotSaved:'Скриншот графа сохранён как новая запись.', profilesSummary:'Сводка профилей', profilesSummaryTitle:'Сводка профилей', profilesSummaryTitleButton:'Показать сводку профилей', profilesPeople:'Профили людей', profilesCompanies:'Профили компаний', profilesAddPerson:'Добавить', profilesAddCompany:'Добавить', profilesAddPersonTitle:'Создать проектный профиль человека', profilesAddCompanyTitle:'Создать проектный профиль компании', profileAddFieldTitle:'Добавить кастомное поле к профилю', profileDeleteProfileTitle:'Удалить профиль', profilesSummaryHint:'Все профили людей и компаний созданные в режиме записей будут отображаться здесь. Также вы можете создавать проектные профили - это профили людей и компаний без привязки к записи, они будут отображаться только здесь.', profileImportantTitle:'Важное', profileProjectAddedPerson:'Проектный профиль человека создан.', profileProjectAddedCompany:'Проектный профиль компании создан.', profileLinkedEntry:'Профиль записи №{number}', profileStandalone:'Проектный профиль', profileDeleteTitle:'Удалить профиль', profileDeleteConfirm:'Удалить профиль?', profileDeleted:'Профиль удалён.', profileExpandCustom:'Развернуть', profileCollapseCustom:'Скрыть', profilesPeopleEmpty:'Профили людей пока отсутствуют.', profilesCompaniesEmpty:'Профили компаний пока отсутствуют.', profileAddFieldTitle:'Добавить кастомное поле профиля', profileDeleteProfileTitle:'Удалить этот профиль' 
});
Object.assign(I18N.uk, {
  relations:'Зв’язки', openRelationsTitle:'Відкрити зв’язки запису', relationsWindowTitle:'Зв’язки запису', closeRelationsTitle:'Закрити вікно зв’язків', relationFiltersTitle:'Фільтри зв’язків', relationColEntry:'Запис', relationColTag:'Тег', relationColText:'Текст', relationColFile:'Файл', relationNoFile:'—', relationSelfDisabled:'Не можна пов’язати запис із самим собою', relationsUpdated:'Зв’язки оновлено для запису #{id}.', noRelationsCandidates:'Підходящих записів не знайдено.', relationJumpToEntry:'Перейти до запису #{number}', graph:'Граф зв’язків', graphTitle:'Граф зв’язків', graphTitleButton:'Показати граф зв’язків', graphEmpty:'Зв’язків поки немає. Почніть пов’язувати записи між собою.', graphZoom:'Масштаб', graphSidebarEmpty:'Виберіть сутність на графі.', graphNodeTitle:'Назва на графі', graphNodeTitlePlaceholder:'Введіть назву', graphNodeInfo:'Інформація про запис', graphSaveTitle:'Зберегти назву', graphUpdated:'Дані вузла графа оновлено для запису #{id}.', graphLinks:'Посилання', graphFiles:'Файли', graphNoSelection:'Виберіть запис на графі', graphOpenTasks:'Задачі', graphOpenNote:'Нотатка', graphOpenTags:'Теги', graphEditEntry:'Змінити', graphDeleteEntry:'Видалити', graphOpenRelations:'Зв’язки', graphResetView:'Скинути розташування графа', graphScreenshot:'Скріншот графа', graphExpand:'Розгорнути граф', graphCollapse:'Згорнути граф', graphResetDone:'Розташування графа скинуто.', graphScreenshotSaved:'Скріншот графа збережено як новий запис.', profilesSummary:'Зведення профілів', profilesSummaryTitle:'Зведення профілів', profilesSummaryTitleButton:'Показати зведення профілів', profilesPeople:'Профілі людей', profilesCompanies:'Профілі компаній', profilesAddPerson:'Додати', profilesAddCompany:'Додати', profilesAddPersonTitle:'Створити проєктний профіль людини', profilesAddCompanyTitle:'Створити проєктний профіль компанії', profileAddFieldTitle:'Додати кастомне поле до профілю', profileDeleteProfileTitle:'Видалити профіль', profilesSummaryHint:'Усі профілі людей і компаній, створені в режимі записів, відображатимуться тут. Також ви можете створювати проєктні профілі — це профілі людей і компаній без прив’язки до запису, вони відображатимуться тільки тут.', profileImportantTitle:'Важливе', profileProjectAddedPerson:'Проєктний профіль людини створено.', profileProjectAddedCompany:'Проєктний профіль компанії створено.', profileLinkedEntry:'Профіль запису №{number}', profileStandalone:'Проєктний профіль', profileDeleteTitle:'Видалити профіль', profileDeleteConfirm:'Видалити профіль?', profileDeleted:'Профіль видалено.', profileExpandCustom:'Розгорнути', profileCollapseCustom:'Сховати', profilesPeopleEmpty:'Профілі людей поки відсутні.', profilesCompaniesEmpty:'Профілі компаній поки відсутні.', profileAddFieldTitle:'Додати кастомне поле профілю', profileDeleteProfileTitle:'Видалити цей профіль' 
});
Object.assign(I18N.en, {
  relations:'Relations', openRelationsTitle:'Open entry relations', relationsWindowTitle:'Entry relations', closeRelationsTitle:'Close relations window', relationFiltersTitle:'Relation filters', relationColEntry:'Entry', relationColTag:'Tag', relationColText:'Text', relationColFile:'File', relationNoFile:'—', relationSelfDisabled:'An entry cannot be linked to itself', relationsUpdated:'Relations updated for entry #{id}.', noRelationsCandidates:'No matching entries found.', relationJumpToEntry:'Go to entry #{number}', graph:'Relationship graph', graphTitle:'Relationship graph', graphTitleButton:'Show relationship graph', graphEmpty:'No relationships yet. Start linking entries together.', graphZoom:'Zoom', graphSidebarEmpty:'Select a node on the graph.', graphNodeTitle:'Graph title', graphNodeTitlePlaceholder:'Enter title', graphNodeInfo:'Entry information', graphSaveTitle:'Save title', graphUpdated:'Graph node data updated for entry #{id}.', graphLinks:'Links', graphFiles:'Files', graphNoSelection:'Select an entry on the graph', graphOpenTasks:'Tasks', graphOpenNote:'Note', graphOpenTags:'Tags', graphEditEntry:'Edit', graphDeleteEntry:'Delete', graphOpenRelations:'Relations', graphResetView:'Reset graph layout', graphScreenshot:'Graph screenshot', graphExpand:'Expand graph', graphCollapse:'Collapse graph', graphResetDone:'Graph layout has been reset.', graphScreenshotSaved:'Graph screenshot saved as a new entry.', profilesSummary:'Profile summary', profilesSummaryTitle:'Profile summary', profilesSummaryTitleButton:'Show profile summary', profilesPeople:'People profiles', profilesCompanies:'Company profiles', profilesAddPerson:'Add', profilesAddCompany:'Add', profilesAddPersonTitle:'Create project person profile', profilesAddCompanyTitle:'Create project company profile', profileAddFieldTitle:'Add a custom profile field', profileDeleteProfileTitle:'Delete profile', profilesSummaryHint:'All people and company profiles created from entry mode will appear here. You can also create project profiles — people and company profiles not linked to an entry; they will appear only here.', profileImportantTitle:'Important', profileProjectAddedPerson:'Project person profile created.', profileProjectAddedCompany:'Project company profile created.', profileLinkedEntry:'Entry profile #{number}', profileStandalone:'Project profile', profileDeleteTitle:'Delete profile', profileDeleteConfirm:'Delete profile?', profileDeleted:'Profile deleted.', profileExpandCustom:'Expand', profileCollapseCustom:'Hide', profilesPeopleEmpty:'No people profiles yet.', profilesCompaniesEmpty:'No company profiles yet.', profileAddFieldTitle:'Add a custom profile field', profileDeleteProfileTitle:'Delete this profile' 
});

function getStoredLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return LANGUAGE_META[saved] ? saved : 'ru';
  } catch {
    return 'ru';
  }
}

async function loadSavedLanguage() {
  try {
    const resp = await api('/api/settings');
    const lang = resp && LANGUAGE_META[resp.language] ? resp.language : getStoredLanguage();
    try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch {}
    return lang;
  } catch {
    return getStoredLanguage();
  }
}

function persistLanguage(lang) {
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch {}
  api('/api/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ language: lang })
  }).catch(() => {});
}

function t(key, vars = {}) {
  const dict = I18N[state.language] || I18N.ru;
  const value = dict[key] ?? I18N.ru[key] ?? key;
  return String(value).replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ''));
}


function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function localeCode() {
  return (LANGUAGE_META[state.language] || LANGUAGE_META.ru).locale;
}

function updateTagIconLabels() {
  TAG_ICONS[0].label = t('noIcon');
  TAG_ICONS[1].label = t('tagLabel');
  TAG_ICONS[2].label = t('starLabel');
  TAG_ICONS[3].label = t('flagLabel');
  TAG_ICONS[4].label = t('searchLabel');
  TAG_ICONS[5].label = t('fileLabel');
  TAG_ICONS[6].label = t('linkLabel');
  TAG_ICONS[7].label = t('userLabel');
  TAG_ICONS[8].label = t('usersLabel');
  TAG_ICONS[9].label = t('imageLabel');
  TAG_ICONS[10].label = t('pinLabel');
  TAG_ICONS[11].label = t('phoneLabel');
  TAG_ICONS[12].label = t('mailLabel');
  TAG_ICONS[13].label = t('alertLabel');
  TAG_ICONS[14].label = t('lockLabel');
  TAG_ICONS[15].label = t('archiveLabel');
  TAG_ICONS[16].label = t('clockLabel');
  TAG_ICONS[17].label = t('globeLabel');
  TAG_ICONS[18].label = t('keyLabel');
}

function applyTranslations() {
  document.documentElement.lang = (LANGUAGE_META[state.language] || LANGUAGE_META.ru).htmlLang;
  const mapping = [
    ['.language-label', 'languageLabel'], ['#projectsScreen .hero h1', 'projectsHeroTitle'],
    ['#projectsScreen .hero .subtitle', 'projectsHeroSubtitle'], ['#projectsScreen .action-group:first-child h2', 'createProjectSection'],
    ['#newProjectName', 'newProjectNamePlaceholder', 'placeholder'], ['#createProjectBtn', 'createProjectBtn'], ['#createProjectBtn', 'createProjectBtnTitle', 'title'],
    ['#projectsScreen .action-group:last-child h2', 'openProjectSection'], ['#projectsScreen .field-hint', 'openProjectHint'], ['#openProjectBtn', 'openProjectBtn'], ['#openProjectBtn', 'openProjectBtnTitle', 'title'], ['#openProjectExtraHint', 'openProjectExtraHint'],
    ['#projectsScreen .panel-header h2', 'recentProjects'], ['#refreshRecentBtn', 'refresh'], ['#refreshRecentBtn', 'refreshRecentTitle', 'title'], ['#workspaceScreen .eyebrow', 'appTitle'],
    ['#openFolderBtn', 'openProjectFolder'], ['#openFolderBtn', 'openProjectFolderTitle', 'title'], ['#backToProjectsBtn', 'projectsBtn'], ['#backToProjectsBtn', 'projectsBtnTitle', 'title'],
    ['#entryText', 'entryTextPlaceholder', 'placeholder'], ['#saveEntryBtn', 'save'], ['#saveEntryBtn', 'saveEntryTitle', 'title'], ['#clearEntryBtn', 'clear'], ['#clearEntryBtn', 'clearEntryTitle', 'title'],
    ['#openTagsBtn span:last-child', 'tags'], ['#openTagsBtn', 'openTagsTitle', 'title'], ['.status-panel h2', 'events'], ['.table-panel h2', 'projectJournal'],
    ['#showProfilesBtn', 'profilesSummary'], ['#showProfilesBtn', 'profilesSummaryTitleButton', 'title'], ['#toggleSearchBtn', 'searchBtn'], ['#toggleSearchBtn', 'searchBtnTitle', 'title'], ['#showGraphBtn', 'graph'], ['#showGraphBtn', 'graphTitleButton', 'title'], ['#showTaskListBtn', 'taskList'], ['#showTaskListBtn', 'taskListTitle', 'title'], ['#showEntriesBtn', 'mainEntries'], ['#showEntriesBtn', 'mainEntriesTitle', 'title'], ['#showTrashBtn', 'trash'], ['#showTrashBtn', 'trashTitle', 'title'],
    ['th.col-date', 'colDate'], ['th.col-text', 'colText'], ['th.col-links', 'colLinks'], ['th.col-notes', 'colNotes'], ['th.col-actions', 'colActions'],
    ['#noteModal h2', 'note'], ['#closeModalBtn', 'closeNoteTitle', 'title'], ['#saveNoteBtn', 'saveNote'], ['#saveNoteBtn', 'saveNoteTitle', 'title'],
    ['#tasksModalTitle', 'tasks'], ['#closeTasksModalBtn', 'closeTasksTitle', 'title'], ['#addTaskBtn', 'addTask'], ['#toggleAllTasksBtn', 'markAllTasks'], ['#deleteAllTasksBtn', 'deleteAllTasks'], ['#tasksModal .task-col-text', 'taskColText'], ['#tasksBoardAddBtn', 'addProjectTask'], ['#relationsModalTitle', 'relationsWindowTitle'], ['#closeRelationsModalBtn', 'closeRelationsTitle', 'title'], ['#profileModalTitle', 'profileTitle'], ['#closeProfileModalBtn', 'profileCloseTitle', 'title'], ['#copyProfileBtn', 'profileCopyTitle', 'title'],
    ['#editModal h2', 'editEntry'], ['#closeEditModalBtn', 'closeEditTitle', 'title'], ['#saveEditBtn', 'saveChanges'], ['#saveEditBtn', 'saveChangesTitle', 'title'],
    ['#tagsModal h2', 'tagsWindowTitle'], ['#closeTagsModalBtn', 'closeTagsTitle', 'title'], ['#tagsTabListBtn', 'tags'], ['#tagsTabCreateBtn', 'createTag'],
    ['#tagNameInput', 'tagNamePlaceholder', 'placeholder'], ['#tagDescriptionInput', 'tagDescriptionPlaceholder', 'placeholder'], ['#saveTagBtn', state.editingTagId ? 'saveTagChanges' : 'saveTag'], ['#cancelTagEditBtn', 'cancelEdit'],
    ['#entryTagsModal h2', 'entryTags'], ['#closeEntryTagsModalBtn', 'closeEntryTagsTitle', 'title'], ['#saveEntryTagsBtn', 'saveEntryTags'], ['#openCreateTagFromEntryBtn', 'createNew'],
    ['#imagePreviewTitle', 'imagePreview'], ['#closeImagePreviewBtn', 'closeImagePreviewTitle', 'title'], ['#imagePreviewEl', 'imagePreview', 'alt'], ['#videoPlayerTitle', 'videoView'], ['#videoMetaTitle', 'metadataTitle'], ['#videoShotLogTitle', 'frameShots'], ['#videoZoomResetBtn', 'reset'], ['#videoSaveFrameBtn', 'saveFrame'], ['#metadataModalTitle', 'metadataTitle'], ['#closeMetadataModalBtn', 'closeMetadataTitle', 'title'],
  ];
  const saveBtn = qs('#saveEntryBtn');
  if (saveBtn && saveBtn.disabled) saveBtn.textContent = t('saving');
  mapping.forEach(([selector, key, attr]) => {
    const el = document.querySelector(selector);
    if (!el) return;
    const value = typeof key === 'string' ? t(key) : t(key);
    if (attr === 'placeholder') el.placeholder = value;
    else if (attr === 'title') el.title = value;
    else if (attr === 'alt') el.alt = value;
    else el.textContent = value;
  });
  qsa('[data-language-select]').forEach((languageSelect) => {
    languageSelect.value = state.language;
    const opts = languageSelect.options;
    if (opts[0]) opts[0].textContent = 'Русский';
    if (opts[1]) opts[1].textContent = 'Українська';
    if (opts[2]) opts[2].textContent = 'English';
  });
  qsa('.language-label').forEach((languageLabel) => { languageLabel.textContent = t('languageLabel'); });
  const dropText = document.querySelector('.dropzone-empty p');
  if (dropText) dropText.innerHTML = `${escapeHtml(t('dropzoneLine1'))}<br>${escapeHtml(t('dropzoneLine2'))}`;
  const colorLabel = document.querySelector('#tagsCreateTab .tag-form-block:nth-of-type(1) .tag-form-label');
  if (colorLabel) colorLabel.textContent = t('tagColorLabel');
  const iconLabel = document.querySelector('#tagsCreateTab .tag-form-block:nth-of-type(2) .tag-form-label');
  if (iconLabel) iconLabel.textContent = t('tagIconLabel');
  const titleEl = document.querySelector('#projectTitle');
  if (titleEl && !state.currentProject) titleEl.textContent = t('projectDefaultTitle');
  updateVideoPlayerLabels();
  setTopCollapsed(state.topCollapsed);
}


Object.assign(I18N.ru, {
  profile: 'Профиль', profileTitle:'Профиль записи', profilePerson:'Профиль человека', profileCompany:'Профиль компании',
  profileCopyTitle:'Скопировать информацию', profileCopied:'Профиль скопирован', profileAddField:'Добавить строку', profilePromptLabel:'Введите название:',
  profileFieldName:'Вид информации', profileFieldValue:'Значение', profileRenameField:'Переименовать строку', profileDeleteField:'Удалить строку',
  profileTabPerson:'Профиль человека', profileTabCompany:'Профиль компании', profileCloseTitle:'Закрыть окно профиля',
  profilePersonFilled:'Заполнен профиль человека', profileCompanyFilled:'Заполнен профиль компании', profileBaseIconTitle:'Открыть профиль записи',
  profileFio:'ФИО', profileBirthDate:'Дата рождения', profileBirthPlace:'Место рождения', profilePhone:'Телефон', profileEmail:'Email', profileAddress:'Адрес', profileWork:'Место работы', profileTransport:'Транспорт',
  profileCompanyName:'Название', profileTaxNumber:'Налоговый номер', profileRegistryNumber:'Номер в реестре', profileRegistryLink:'Ссылка на реестр', profileWebsite:'Сайт', profileLegalAddress:'Юридический адрес', profileDirector:'Директор', profileFounders:'Учредители',
  profileNoFields:'Поля профиля появятся здесь', profileLabelSaved:'Название строки обновлено', profileFieldDeleted:'Строка профиля удалена', profileFieldAdded:'Добавлена строка профиля', profileUpdated:'Профиль обновлён'
});
Object.assign(I18N.uk, {
  profile: 'Профіль', profileTitle:'Профіль запису', profilePerson:'Профіль людини', profileCompany:'Профіль компанії',
  profileCopyTitle:'Скопіювати інформацію', profileCopied:'Профіль скопійовано', profileAddField:'Додати рядок', profilePromptLabel:'Введіть назву:',
  profileFieldName:'Вид інформації', profileFieldValue:'Значення', profileRenameField:'Перейменувати рядок', profileDeleteField:'Видалити рядок',
  profileTabPerson:'Профіль людини', profileTabCompany:'Профіль компанії', profileCloseTitle:'Закрити вікно профілю',
  profilePersonFilled:'Заповнено профіль людини', profileCompanyFilled:'Заповнено профіль компанії', profileBaseIconTitle:'Відкрити профіль запису',
  profileFio:'ПІБ', profileBirthDate:'Дата народження', profileBirthPlace:'Місце народження', profilePhone:'Телефон', profileEmail:'Email', profileAddress:'Адреса', profileWork:'Місце роботи', profileTransport:'Транспорт',
  profileCompanyName:'Назва', profileTaxNumber:'Податковий номер', profileRegistryNumber:'Номер у реєстрі', profileRegistryLink:'Посилання на реєстр', profileWebsite:'Сайт', profileLegalAddress:'Юридична адреса', profileDirector:'Директор', profileFounders:'Засновники',
  profileNoFields:'Поля профілю з’являться тут', profileLabelSaved:'Назву рядка оновлено', profileFieldDeleted:'Рядок профілю видалено', profileFieldAdded:'Додано рядок профілю', profileUpdated:'Профіль оновлено'
});
Object.assign(I18N.en, {
  profile: 'Profile', profileTitle:'Entry profile', profilePerson:'Person profile', profileCompany:'Company profile',
  profileCopyTitle:'Copy information', profileCopied:'Profile copied', profileAddField:'Add row', profilePromptLabel:'Enter label:',
  profileFieldName:'Field', profileFieldValue:'Value', profileRenameField:'Rename row', profileDeleteField:'Delete row',
  profileTabPerson:'Person profile', profileTabCompany:'Company profile', profileCloseTitle:'Close profile window',
  profilePersonFilled:'Person profile filled', profileCompanyFilled:'Company profile filled', profileBaseIconTitle:'Open entry profile',
  profileFio:'Full name', profileBirthDate:'Date of birth', profileBirthPlace:'Place of birth', profilePhone:'Phone', profileEmail:'Email', profileAddress:'Address', profileWork:'Workplace', profileTransport:'Transport',
  profileCompanyName:'Name', profileTaxNumber:'Tax number', profileRegistryNumber:'Registry number', profileRegistryLink:'Registry link', profileWebsite:'Website', profileLegalAddress:'Legal address', profileDirector:'Director', profileFounders:'Founders',
  profileNoFields:'Profile fields will appear here', profileLabelSaved:'Field label updated', profileFieldDeleted:'Profile row deleted', profileFieldAdded:'Profile row added', profileUpdated:'Profile updated'
});


Object.assign(I18N.ru, {
  searchBtn:'Поиск', searchBtnTitle:'Открыть поиск по журналу', searchPlaceholder:'Введите запрос', searchScopeTitle:'Искать в:', searchClear:'Очистить', searchScopeAll:'Везде', searchScopeText:'В тексте записей', searchScopeLinks:'В ссылках', searchScopeNotes:'В заметках', searchScopeProfiles:'В профилях', searchScopeTasks:'В задачах', searchHelpTitle:'Справка', searchHelpText:'- Поиск работает интерактивно - результаты будут появляться сразу при написании запроса.\n- Символ * означает любое количество любых символов.\n- Регистр не учитывается.\n- В результатах будут показаны только записи таблицы, если поисковый запрос обнаружен в проектных профилях или проектных задачах - будет показано уведомление', searchResultsCount:'Найдено результатов: {count}', searchBreakdownTitle:'Из них:', searchInTextCount:'в тексте записей — {count}', searchInLinksCount:'в ссылках — {count}', searchInNotesCount:'в заметках — {count}', searchInProfilesCount:'в профилях — {count}', searchInTasksCount:'в задачах — {count}', searchProjectTasksFound:'Найдено в проектных задачах', searchProjectProfilesFound:'Найдено в проектных профилях', searchNoResults:'Ничего не найдено', searchFoundIn:'Найдено в: {where}', searchFoundText:'тексте записи', searchFoundLinks:'ссылках', searchFoundNotes:'заметках', searchFoundProfiles:'профилях', searchFoundTasks:'задачах'
});
Object.assign(I18N.uk, {
  searchBtn:'Пошук', searchBtnTitle:'Відкрити пошук у журналі', searchPlaceholder:'Введіть запит', searchScopeTitle:'Шукати в:', searchClear:'Очистити', searchScopeAll:'Скрізь', searchScopeText:'У тексті записів', searchScopeLinks:'У посиланнях', searchScopeNotes:'У нотатках', searchScopeProfiles:'У профілях', searchScopeTasks:'У задачах', searchHelpTitle:'Довідка', searchHelpText:'- Пошук працює інтерактивно - результати з’являтимуться одразу під час введення запиту.\n- Символ * означає будь-яку кількість будь-яких символів.\n- Регістр не враховується.\n- У результатах будуть показані лише записи таблиці, якщо пошуковий запит знайдено у проектних профілях або проектних задачах - буде показано повідомлення', searchResultsCount:'Знайдено результатів: {count}', searchBreakdownTitle:'З них:', searchInTextCount:'у тексті записів — {count}', searchInLinksCount:'у посиланнях — {count}', searchInNotesCount:'у нотатках — {count}', searchInProfilesCount:'у профілях — {count}', searchInTasksCount:'у задачах — {count}', searchProjectTasksFound:'Знайдено у проектних задачах', searchProjectProfilesFound:'Знайдено у проектних профілях', searchNoResults:'Нічого не знайдено', searchFoundIn:'Знайдено в: {where}', searchFoundText:'тексті запису', searchFoundLinks:'посиланнях', searchFoundNotes:'нотатках', searchFoundProfiles:'профілях', searchFoundTasks:'задачах'
});
Object.assign(I18N.en, {
  searchBtn:'Search', searchBtnTitle:'Open journal search', searchPlaceholder:'Enter query', searchScopeTitle:'Search in:', searchClear:'Clear', searchScopeAll:'Everywhere', searchScopeText:'In entry text', searchScopeLinks:'In links', searchScopeNotes:'In notes', searchScopeProfiles:'In profiles', searchScopeTasks:'In tasks', searchHelpTitle:'Help', searchHelpText:'- Search works interactively - results appear as you type.\n- The * symbol means any number of any characters.\n- Search is case-insensitive.\n- Only table entries are shown in the results; if the query is found in project profiles or project tasks, a notification will be shown', searchResultsCount:'Results found: {count}', searchBreakdownTitle:'Of them:', searchInTextCount:'in entry text — {count}', searchInLinksCount:'in links — {count}', searchInNotesCount:'in notes — {count}', searchInProfilesCount:'in profiles — {count}', searchInTasksCount:'in tasks — {count}', searchProjectTasksFound:'Found in project tasks', searchProjectProfilesFound:'Found in project profiles', searchNoResults:'Nothing found', searchFoundIn:'Found in: {where}', searchFoundText:'entry text', searchFoundLinks:'links', searchFoundNotes:'notes', searchFoundProfiles:'profiles', searchFoundTasks:'tasks'
});
function setLanguage(lang, skipRerender = false) {
  state.language = LANGUAGE_META[lang] ? lang : 'ru';
  persistLanguage(state.language);
  updateTagIconLabels();
  applyTranslations();
  updateParentFolderSummary();
  updateBoardHeader();
  setTopCollapsed(state.topCollapsed);
  if (!skipRerender) {
    if (typeof renderPendingFiles === 'function') renderPendingFiles();
    if (typeof renderTagFilters === 'function') renderTagFilters();
    if (typeof renderTasksModal === 'function') renderTasksModal();
    if (typeof renderTasksBoard === 'function') renderTasksBoard();
    if (typeof renderRelationsModal === 'function') renderRelationsModal();
    if (typeof renderProfileModal === 'function' && state.profileModalEntryId) renderProfileModal();
    if (typeof renderGraphBoard === 'function' && state.currentMode === 'graph') renderGraphBoard();
    if (typeof renderProfilesBoard === 'function' && state.currentMode === 'profiles') renderProfilesBoard();
    if (typeof renderTagsList === 'function') renderTagsList();
    if (typeof renderTagColorOptions === 'function') renderTagColorOptions();
    if (typeof renderTagIconOptions === 'function') renderTagIconOptions();
    if (typeof renderEntryTagSelector === 'function') renderEntryTagSelector();
    if (typeof renderEntries === 'function') renderEntries(state.currentMode === 'trash' ? state.trashCache : state.entryCache, state.currentMode === 'trash');
    if (typeof updateImageEditorLabels === 'function') updateImageEditorLabels();
    if (typeof updateVideoPlayerLabels === 'function') updateVideoPlayerLabels();
    if (typeof renderVideoShotLog === 'function') renderVideoShotLog();
    if (typeof loadRecent === 'function') loadRecent().catch(() => {});
  }
}


const state = {
  currentProject: null,
  currentMode: 'entries',
  pendingFiles: [],
  pendingHiddenLinks: [],
  noteEntryId: null,
  editEntryId: null,
  selectedParentPath: '',
  statusReady: false,
  pendingFilesStatusEl: null,
  imagePreviewOpen: false,
  videoPlayer: null,
  topCollapsed: false,
  entryCache: [],
  trashCache: [],
  recentProjectsCache: [],
  tags: [],
  tasksCache: [],
  relationsCache: [],
  tasksModalEntryId: null,
  relationsModalEntryId: null,
  profileModalEntryId: null,
  profileModalTab: 'person',
  profilesCache: [],
  activeProfileSaveTimers: {},
  profileSaveChain: Promise.resolve(),
  profileSummaryExpanded: {},
  profileSummaryVisibleIds: {},
  graphMetaCache: [],
  selectedGraphEntryId: null,
  graphZoom: 1,
  graphPositions: {},
  graphDraggingEntryId: null,
  graphViewport: { left: 0, top: 0 },
  graphExpanded: false,
  graphForceViewport: false,
  graphPanPointerId: null,
  relationModalTagFilter: null,
  relationModalFavoriteFilter: false,
  activeTaskSaveTimers: {},
  activeTagFilter: null,
  activeFavoriteFilter: false,
  searchOpen: false,
  searchQuery: '',
  searchScopes: { all: true, text: false, links: false, notes: false, profiles: false, tasks: false },
  searchStats: null,
  editingTagId: null,
  selectedTagColor: '',
  selectedTagIcon: '',
  entryTagsEntryId: null,
  entrySelectedTagIds: [],
  pendingScrollEntryId: null,
  imageEditor: null,
  imageEditorPrefs: { activeTool: 'pan', strokeColor: '#00e6b8', strokeWidth: 3 },
  attachmentPreviewNonce: 0,
  videoPlayer: null,
};

const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => Array.from(document.querySelectorAll(sel));

function showScreen(id) {
  qsa('.screen').forEach((el) => el.classList.remove('active'));
  qs(id).classList.add('active');
}

function pushStatus(message, type = 'info') {
  const feed = qs('#statusFeed');
  if (!feed || !state.statusReady) return null;
  const item = document.createElement('div');
  item.className = `status-item ${type === 'error' ? 'error' : type === 'warn' ? 'warn' : ''}`;
  item.textContent = message;
  feed.prepend(item);
  return item;
}

function showConfirmDialog(message) {
  return new Promise((resolve) => {
    const modal = qs('#confirmModal');
    const text = qs('#confirmModalText');
    const title = qs('#confirmModalTitle');
    const okBtn = qs('#confirmModalOkBtn');
    const cancelBtn = qs('#confirmModalCancelBtn');
    if (!modal || !text || !okBtn || !cancelBtn) {
      resolve(window.confirm(message));
      return;
    }
    text.textContent = message || '';
    if (title) title.textContent = t('confirmTitle');
    okBtn.textContent = t('confirmYes');
    cancelBtn.textContent = t('confirmNo');
    const cleanup = (result) => {
      modal.classList.add('hidden');
      okBtn.removeEventListener('click', onOk);
      cancelBtn.removeEventListener('click', onCancel);
      modal.removeEventListener('click', onBackdrop);
      document.removeEventListener('keydown', onKey);
      resolve(result);
    };
    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);
    const onBackdrop = (e) => { if (e.target === modal) cleanup(false); };
    const onKey = (e) => { if (e.key === 'Escape') cleanup(false); };
    okBtn.addEventListener('click', onOk);
    cancelBtn.addEventListener('click', onCancel);
    modal.addEventListener('click', onBackdrop);
    document.addEventListener('keydown', onKey);
    modal.classList.remove('hidden');
    okBtn.focus();
  });
}

function setSaveEntryPending(isPending) {
  const btn = qs('#saveEntryBtn');
  if (!btn) return;
  btn.disabled = !!isPending;
  btn.textContent = isPending ? t('saving') : t('save');
}

function setPendingFilesStatus(count) {
  const feed = qs('#statusFeed');
  if (!feed || !state.statusReady) return;
  if (count <= 0) {
    if (state.pendingFilesStatusEl) {
      state.pendingFilesStatusEl.remove();
      state.pendingFilesStatusEl = null;
    }
    return;
  }
  const message = t('filesAddedCount', { count });
  if (!state.pendingFilesStatusEl || !state.pendingFilesStatusEl.isConnected) {
    state.pendingFilesStatusEl = pushStatus(message);
    return;
  }
  state.pendingFilesStatusEl.textContent = message;
}

async function api(url, options = {}) {
  let resp;
  try {
    resp = await fetch(url, options);
  } catch (err) {
    throw new Error(err && err.message ? err.message : 'Network request failed');
  }
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
  return data;
}

function clearStatusFeed() {
  const feed = qs('#statusFeed');
  if (feed) feed.innerHTML = '';
}

function updateParentFolderSummary() {
  const btn = qs('#pickParentBtn');
  if (!btn) return;
  btn.textContent = state.selectedParentPath ? t('projectFolderPrefix', { path: state.selectedParentPath }) : t('chooseProjectFolderBtn');
  btn.title = t('pickProjectFolderTitle');
}

async function pickDirectory(title) {
  const data = await api('/api/system/select-directory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  return { path: data.path || '', error: data.error || '', cancelled: !!data.cancelled };
}

function formatDateParts(value) {
  try {
    const dt = new Date(value);
    return {
      date: dt.toLocaleDateString(localeCode()),
      time: dt.toLocaleTimeString(localeCode())
    };
  } catch {
    return { date: value, time: '' };
  }
}

function shortText(text, max = 120) {
  return text && text.length > max ? `${text.slice(0, max)}…` : (text || '');
}

function renderPendingFiles() {
  const box = qs('#pendingFiles');
  const empty = qs('.dropzone-empty');
  if (!box || !empty) return;
  box.innerHTML = '';
  empty.style.display = state.pendingFiles.length ? 'none' : 'grid';
  state.pendingFiles.forEach((file, idx) => {
    const row = document.createElement('div');
    row.className = 'pending-file';
    row.innerHTML = `
      <div class="pending-file-text"><strong>${escapeHtml(file.name)}</strong><br><span>${Math.round(file.size / 1024)} ${escapeHtml(t('kbShort'))}</span></div>
      <button type="button" class="pending-remove-btn" title="${escapeAttr(t('removeFileFromListTitle'))}" aria-label="${escapeAttr(t('removeFileAria'))}">✕</button>`;
    row.querySelector('.pending-remove-btn').onclick = (e) => {
      e.stopPropagation();
      state.pendingFiles.splice(idx, 1);
      renderPendingFiles();
      setPendingFilesStatus(state.pendingFiles.length);
    };
    box.appendChild(row);
  });
}

function fileEmoji(file) {
  switch (file.category) {
    case 'images': return '🖼';
    case 'videos': return '🎬';
    case 'documents': return '📄';
    default: return '📦';
  }
}

function imagePreview(file) {
  const ts = state.attachmentPreviewNonce ? `?ts=${state.attachmentPreviewNonce}` : '';
  if (file.category === 'images') {
    const nameAttr = escapeAttr(file.original_name || t('imageDefaultName'));
    return `<button type="button" class="attachment-preview-btn" title="${escapeAttr(t('openImagePreviewTitle'))}" onclick="openImagePreview(${file.id}, '${nameAttr}')">
      <img class="attachment-preview" src="/api/project/attachment/${file.id}/view${ts}" alt="${escapeHtml(file.original_name)}">
    </button>`;
  }
  if (file.category === 'videos') {
    const nameAttr = escapeAttr(file.original_name || t('videoPreview'));
    return `<button type="button" class="attachment-preview-btn" title="${escapeAttr(t('videoPreview'))}" onclick="openVideoPreview(${file.id}, '${nameAttr}')">
      <video class="attachment-preview attachment-video-preview" src="/api/project/attachment/${file.id}/view${ts}#t=1" muted preload="metadata" playsinline></video>
      <span class="video-preview-play">▶</span>
    </button>`;
  }
  return `<div class="attachment-fallback">${fileEmoji(file)}</div>`;
}

function iconSvg(name, className = '') {
  const cls = className ? ` class="${className}"` : '';
  const icons = {
    tag: `<svg${cls} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.75 10.2V5.75A1.75 1.75 0 0 1 5.5 4h4.45c.46 0 .9.18 1.24.51l8.3 8.3a1.75 1.75 0 0 1 0 2.48l-4.2 4.2a1.75 1.75 0 0 1-2.48 0l-8.3-8.3a1.75 1.75 0 0 1-.51-1.24Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8.1" cy="8.1" r="1.45" fill="currentColor"/></svg>`,
    star: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m8 2 1.68 3.4 3.75.54-2.72 2.65.64 3.74L8 10.56l-3.35 1.77.64-3.74L2.57 5.94l3.75-.54L8 2Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>`,
    flag: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 13.5V2.5m0 1h6.2l-.8 1.9.8 2H4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    search: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7" r="3.5" stroke="currentColor" stroke-width="1.35"/><path d="m10 10 3 3" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`,
    file: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 2.5h4l2 2v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M9 2.5v2h2" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
    link: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.2 9.8 4.4 11.6a2.1 2.1 0 1 1-2.97-2.97L3.24 6.8a2.1 2.1 0 0 1 2.97 0" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M9.8 6.2 11.6 4.4a2.1 2.1 0 1 1 2.97 2.97L12.76 9.2a2.1 2.1 0 0 1-2.97 0" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="m5.6 10.4 4.8-4.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
    relation: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.2 9.8 4.4 11.6a2.1 2.1 0 1 1-2.97-2.97L3.24 6.8a2.1 2.1 0 0 1 2.97 0" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/><path d="M9.8 6.2 11.6 4.4a2.1 2.1 0 1 1 2.97 2.97L12.76 9.2a2.1 2.1 0 0 1-2.97 0" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/><path d="m5.6 10.4 4.8-4.8" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/></svg>`,
    user: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="5.5" r="2.2" stroke="currentColor" stroke-width="1.25"/><path d="M3.5 12.5a4.5 4.5 0 0 1 9 0" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>`,
    company: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.8 13.2h10.4M4 13.2V6.2m2.6 7V6.2m2.8 7V6.2m2.6 7V6.2M3.2 6.2h9.6L8 2.8 3.2 6.2Z" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
    users: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="5.7" r="1.8" stroke="currentColor" stroke-width="1.2"/><circle cx="10.8" cy="6.2" r="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M2.8 12.4a3.5 3.5 0 0 1 6.4-1.9" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><path d="M8.9 12.4a2.9 2.9 0 0 1 4.3-1.3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    image: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="3" width="11" height="10" rx="1.2" stroke="currentColor" stroke-width="1.2"/><circle cx="6" cy="6.3" r="1.1" fill="currentColor"/><path d="m4.3 11 2.5-2.5 1.8 1.8 1.5-1.5 1.6 2.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    pin: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 13s3-3.23 3-5.5a3 3 0 1 0-6 0C5 9.77 8 13 8 13Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><circle cx="8" cy="7.5" r="1.1" fill="currentColor"/></svg>`,
    phone: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.2 2.9c.3-.3.79-.3 1.1 0l1.12 1.12c.3.3.3.79 0 1.1L6.6 5.93a8.16 8.16 0 0 0 3.47 3.47l.81-.81c.3-.3.79-.3 1.1 0l1.12 1.12c.3.3.3.79 0 1.1l-.72.72c-.6.6-1.53.76-2.3.41A11.5 11.5 0 0 1 3.65 5.2c-.35-.77-.19-1.7.41-2.3l1.14-1.14Z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>`,
    mail: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="3.5" width="11" height="9" rx="1.2" stroke="currentColor" stroke-width="1.2"/><path d="m3.5 5 4.1 3 4.9-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    alert: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.2 12.6 12H3.4L8 3.2Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><path d="M8 6.2v2.9" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/><circle cx="8" cy="10.7" r=".75" fill="currentColor"/></svg>`,
    lock: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3.5" y="7" width="9" height="6" rx="1.2" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 7V5.6a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    archive: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="10" height="9" rx="1.2" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 4h11M6.2 8H9.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    clock: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="5.2" stroke="currentColor" stroke-width="1.2"/><path d="M8 5.3v3.2l2.1 1.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    globe: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="5.2" stroke="currentColor" stroke-width="1.2"/><path d="M2.9 8h10.2M8 2.8c1.5 1.4 2.4 3.2 2.4 5.2S9.5 11.8 8 13.2M8 2.8C6.5 4.2 5.6 6 5.6 8s.9 3.8 2.4 5.2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    key: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="5.4" cy="8" r="2.4" stroke="currentColor" stroke-width="1.2"/><path d="M7.6 8h5.2M10.3 8v1.8M11.8 8v1.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    bookmark: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.7h8a.8.8 0 0 1 .8.8v9.8L8 10.7 3.2 13.3V3.5a.8.8 0 0 1 .8-.8Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>`,
    saveDisk: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3.5A1.5 1.5 0 0 1 4.5 2h6.2l2.3 2.3V12.5A1.5 1.5 0 0 1 11.5 14h-7A1.5 1.5 0 0 1 3 12.5v-9Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M5.2 2.8v3.1h4.7V2.8M5.2 10.2h5.6v2.2H5.2z" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg>`,
    reset: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.2 5.8A5 5 0 1 1 4.6 11.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><path d="M3.1 2.9v3.2h3.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    camera: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.1 4 6 2.8h4l.9 1.2h1.7A1.4 1.4 0 0 1 14 5.4v6.2a1.4 1.4 0 0 1-1.4 1.4H3.4A1.4 1.4 0 0 1 2 11.6V5.4A1.4 1.4 0 0 1 3.4 4h1.7Z" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/><circle cx="8" cy="8.4" r="2.25" stroke="currentColor" stroke-width="1.15"/></svg>`,
    expand: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 3H3v3M10 3h3v3M6 13H3v-3M10 13h3v-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.2 5.2 3 3M10.8 5.2 13 3M5.2 10.8 3 13M10.8 10.8 13 13" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    collapse: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6V3h3M13 6V3h-3M3 10v3h3M13 10v3h-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.2 5.2 7.4 3M10.8 5.2 8.6 3M5.2 10.8 7.4 13M10.8 10.8 8.6 13" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`,
    noColor: `<svg${cls} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="2.5" width="11" height="11" rx="3" stroke="currentColor" stroke-width="1.2"/><path d="M4 12 12 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`
  };
  return icons[name] || '';
}

function tagIconHtml(value, className = 'tag-svg-icon') {
  return value ? iconSvg(value, className) : '';
}


function shortTagName(name, max = 10) {
  const value = String(name || '');
  return value.length > max ? `${value.slice(0, max)}…` : value;
}


function makePreviewText(text, max = 1000) {
  const normalized = normalizeDisplayText(text);
  if (!normalized) return { text: '', truncated: false };
  if (normalized.length <= max) return { text: normalized, truncated: false };
  let cutoff = normalized.lastIndexOf('\n', max);
  if (cutoff < Math.floor(max * 0.6)) cutoff = normalized.lastIndexOf(' ', max);
  if (cutoff < Math.floor(max * 0.6)) cutoff = max;
  return {
    text: normalized.slice(0, cutoff).trimEnd() + '…',
    truncated: true,
  };
}

function tagIconGlyph(value) {
  const raw = value || '';
  const legacy = { '🏷':'tag', '★':'star', '⚑':'flag', '⌕':'search', '📄':'file', '🔗':'link', '👤':'user', '👥':'users', '🖼':'image', '📍':'pin', '☎':'phone', '✉':'mail', '⚠':'alert', '🔒':'lock', '🗄':'archive', '🕒':'clock' };
  const normalized = legacy[raw] || raw;
  const found = TAG_ICONS.find((item) => item.value === normalized);
  return found ? found.value : '';
}

function asTagArray(value) {
  return Array.isArray(value) ? value : [];
}

function tagsForEntry(entry) {
  return asTagArray(entry && entry.tags);
}

function pickEntryColorTag(entry) {
  const tags = tagsForEntry(entry);
  return [...tags].reverse().find((tag) => tag && tag.color) || null;
}

function tagChipHtml(tag, compact = false) {
  const color = tag && tag.color ? tag.color : '';
  const icon = tagIconGlyph(tag && tag.icon);
  const name = shortTagName(tag && tag.name);
  return `<span class="tag-chip${compact ? ' compact' : ''}" title="${escapeAttr(tag?.name || '')}"${color ? ` style="--tag-color:${escapeAttr(color)}"` : ''}>${icon ? `<span class="tag-chip-icon">${tagIconHtml(icon, 'tag-svg-icon')}</span>` : ''}<span class="tag-chip-text">${escapeHtml(name)}</span></span>`;
}



function normalizeSearchString(value) {
  return String(value || '').toLocaleLowerCase(localeCode());
}

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildSearchRegex(query) {
  const trimmed = String(query || '').trim();
  if (!trimmed) return null;
  const parts = trimmed.split('*').map((part) => escapeRegex(part));
  return new RegExp(parts.join('.*'), 'giu');
}

function searchRegexForTest(query) {
  const regex = buildSearchRegex(query);
  return regex ? new RegExp(regex.source, 'iu') : null;
}

function effectiveSearchScopes() {
  const scopes = state.searchScopes || {};
  if (scopes.all) return { all: true, text: true, links: true, notes: true, profiles: true, tasks: true };
  const hasSpecific = ['text', 'links', 'notes', 'profiles', 'tasks'].some((key) => !!scopes[key]);
  if (!hasSpecific) return { all: true, text: true, links: true, notes: true, profiles: true, tasks: true };
  return { all: false, text: !!scopes.text, links: !!scopes.links, notes: !!scopes.notes, profiles: !!scopes.profiles, tasks: !!scopes.tasks };
}

function searchEnabled() {
  return state.currentMode === 'entries' && state.searchOpen;
}

function entryProfilesForSearch(entryId) {
  return asArray(state.profilesCache).filter((profile) => Number(profile.entry_id) === Number(entryId));
}

function standaloneProfilesForSearch() {
  return asArray(state.profilesCache).filter((profile) => profile.entry_id == null);
}

function taskTextForSearch(task) {
  return String(task && task.text || '');
}

function profileTextForSearch(profile) {
  return orderedProfileFields(profile).map((field) => `${field.label}: ${field.value || ''}`).join('\n');
}

function entrySearchMatch(entry, query, scopes) {
  const tester = searchRegexForTest(query);
  if (!tester) return null;
  const matches = { text: false, links: false, notes: false, profiles: false, tasks: false };
  if (scopes.text && tester.test(normalizeDisplayText(entry.text || ''))) matches.text = true;
  tester.lastIndex = 0;
  if (scopes.links) {
    const linksText = asArray(entry.links).map((link) => link && link.url || '').join('\n');
    if (linksText && tester.test(linksText)) matches.links = true;
    tester.lastIndex = 0;
  }
  if (scopes.notes && tester.test(String(entry.notes || ''))) matches.notes = true;
  tester.lastIndex = 0;
  if (scopes.profiles) {
    const profilesText = entryProfilesForSearch(entry.id).map(profileTextForSearch).join('\n');
    if (profilesText && tester.test(profilesText)) matches.profiles = true;
    tester.lastIndex = 0;
  }
  if (scopes.tasks) {
    const tasksText = asArray(state.tasksCache).filter((task) => Number(task.entry_id) === Number(entry.id)).map(taskTextForSearch).join('\n');
    if (tasksText && tester.test(tasksText)) matches.tasks = true;
    tester.lastIndex = 0;
  }
  return Object.values(matches).some(Boolean) ? matches : null;
}

function computeSearchStats(entries) {
  if (!searchEnabled()) return null;
  const query = String(state.searchQuery || '').trim();
  if (!query) return null;
  const scopes = effectiveSearchScopes();
  const matchesByEntryId = {};
  const breakdown = { text: 0, links: 0, notes: 0, profiles: 0, tasks: 0 };
  const matchedEntries = [];
  asArray(entries).forEach((entry) => {
    const match = entrySearchMatch(entry, query, scopes);
    if (!match) return;
    matchesByEntryId[Number(entry.id)] = match;
    matchedEntries.push(entry);
    Object.keys(breakdown).forEach((key) => { if (match[key]) breakdown[key] += 1; });
  });
  const tester = searchRegexForTest(query);
  const projectHits = { tasks: false, profiles: false };
  if (tester && scopes.tasks) {
    const taskText = asArray(state.tasksCache).filter((task) => task.entry_id == null).map(taskTextForSearch).join('\n');
    projectHits.tasks = !!taskText && tester.test(taskText);
    tester.lastIndex = 0;
  }
  if (tester && scopes.profiles) {
    const profileText = standaloneProfilesForSearch().map(profileTextForSearch).join('\n');
    projectHits.profiles = !!profileText && tester.test(profileText);
  }
  return { query, scopes, matchesByEntryId, matchedEntries, total: matchedEntries.length, breakdown, projectHits };
}

function searchMatchLabels(match) {
  if (!match) return '';
  const labels = [];
  if (match.text) labels.push(t('searchFoundText'));
  if (match.links) labels.push(t('searchFoundLinks'));
  if (match.notes) labels.push(t('searchFoundNotes'));
  if (match.profiles) labels.push(t('searchFoundProfiles'));
  if (match.tasks) labels.push(t('searchFoundTasks'));
  return labels.join(', ');
}

function highlightSearchTextHtml(text, query) {
  const raw = String(text || '');
  const regex = buildSearchRegex(query);
  if (!regex || !raw) return escapeHtml(raw);
  let result = '';
  let lastIndex = 0;
  raw.replace(regex, (match, ...args) => {
    const offset = args[args.length - 2];
    if (offset > lastIndex) result += escapeHtml(raw.slice(lastIndex, offset));
    result += `<mark class="search-highlight">${escapeHtml(match)}</mark>`;
    lastIndex = offset + match.length;
    return match;
  });
  if (!result) return escapeHtml(raw);
  if (lastIndex < raw.length) result += escapeHtml(raw.slice(lastIndex));
  return result;
}

function renderSearchPanel() {
  const panel = qs('#searchPanel');
  const toggleBtn = qs('#toggleSearchBtn');
  if (!panel || !toggleBtn) return;
  const visible = state.currentMode === 'entries';
  toggleBtn.classList.toggle('hidden', !visible);
  if (!visible || !state.searchOpen) {
    panel.classList.add('hidden');
    panel.innerHTML = '';
    toggleBtn.classList.toggle('active-tab', false);
    return;
  }
  const activeEl = document.activeElement;
  const hadInputFocus = !!activeEl && activeEl.id === 'searchInput';
  const selectionStart = hadInputFocus && typeof activeEl.selectionStart === 'number' ? activeEl.selectionStart : null;
  const selectionEnd = hadInputFocus && typeof activeEl.selectionEnd === 'number' ? activeEl.selectionEnd : null;
  toggleBtn.classList.toggle('active-tab', true);
  panel.classList.remove('hidden');
  const stats = state.searchStats;
  const countsBlock = stats && stats.query ? `
    <div class="search-stats-line">${escapeHtml(t('searchResultsCount', { count: stats.total }))}</div>
    <div class="search-stats-subtitle">${escapeHtml(t('searchBreakdownTitle'))}</div>
    <div class="search-stats-list">
      <div>${escapeHtml(t('searchInTextCount', { count: stats.breakdown.text }))}</div>
      <div>${escapeHtml(t('searchInLinksCount', { count: stats.breakdown.links }))}</div>
      <div>${escapeHtml(t('searchInNotesCount', { count: stats.breakdown.notes }))}</div>
      <div>${escapeHtml(t('searchInProfilesCount', { count: stats.breakdown.profiles }))}</div>
      <div>${escapeHtml(t('searchInTasksCount', { count: stats.breakdown.tasks }))}</div>
    </div>` : '';
  const messages = [];
  if (stats && stats.query && stats.projectHits.tasks) messages.push(`<div class="search-message">${escapeHtml(t('searchProjectTasksFound'))}</div>`);
  if (stats && stats.query && stats.projectHits.profiles) messages.push(`<div class="search-message">${escapeHtml(t('searchProjectProfilesFound'))}</div>`);
  if (stats && stats.query && !stats.total && !stats.projectHits.tasks && !stats.projectHits.profiles) messages.push(`<div class="search-message warn">${escapeHtml(t('searchNoResults'))}</div>`);
  const scopes = state.searchScopes || {};
  panel.innerHTML = `<div class="search-panel-grid">
    <div class="search-panel-col search-panel-col-main">
      <div class="search-input-row"><input id="searchInput" class="search-input" type="text" placeholder="${escapeAttr(t('searchPlaceholder'))}" value="${escapeAttr(state.searchQuery || '')}"><button id="clearSearchBtn" class="secondary-btn" type="button">${escapeHtml(t('searchClear'))}</button></div>
      <div class="search-feedback">${countsBlock}${messages.join('')}</div>
    </div>
    <div class="search-panel-col search-panel-col-scopes">
      <div class="search-scope-title">${escapeHtml(t('searchScopeTitle'))}</div>
      <label class="search-scope-item"><input type="checkbox" data-search-scope="all" ${scopes.all ? 'checked' : ''}><span>${escapeHtml(t('searchScopeAll'))}</span></label>
      <label class="search-scope-item"><input type="checkbox" data-search-scope="text" ${scopes.text ? 'checked' : ''}><span>${escapeHtml(t('searchScopeText'))}</span></label>
      <label class="search-scope-item"><input type="checkbox" data-search-scope="links" ${scopes.links ? 'checked' : ''}><span>${escapeHtml(t('searchScopeLinks'))}</span></label>
      <label class="search-scope-item"><input type="checkbox" data-search-scope="notes" ${scopes.notes ? 'checked' : ''}><span>${escapeHtml(t('searchScopeNotes'))}</span></label>
      <label class="search-scope-item"><input type="checkbox" data-search-scope="profiles" ${scopes.profiles ? 'checked' : ''}><span>${escapeHtml(t('searchScopeProfiles'))}</span></label>
      <label class="search-scope-item"><input type="checkbox" data-search-scope="tasks" ${scopes.tasks ? 'checked' : ''}><span>${escapeHtml(t('searchScopeTasks'))}</span></label>
    </div>
    <div class="search-panel-col search-panel-col-help"><div class="search-help-title">${escapeHtml(t('searchHelpTitle'))}</div><div class="search-help-text">${escapeHtml(t('searchHelpText'))}</div></div>
  </div>`;
  const input = qs('#searchInput');
  if (input) {
    input.addEventListener('input', (e) => { state.searchQuery = e.target.value || ''; rerenderSearchResults(); });
    if (hadInputFocus) {
      input.focus();
      if (selectionStart != null && selectionEnd != null) input.setSelectionRange(selectionStart, selectionEnd);
    }
  }
  const clearBtn = qs('#clearSearchBtn');
  if (clearBtn) clearBtn.onclick = () => {
    state.searchQuery = '';
    rerenderSearchResults();
    const el = qs('#searchInput');
    if (el) { el.value = ''; el.focus(); }
  };
  qsa('#searchPanel [data-search-scope]').forEach((el) => el.addEventListener('change', handleSearchScopeToggle));
}

function handleSearchScopeToggle(e) {
  const key = e.target.getAttribute('data-search-scope');
  if (!key) return;
  if (key === 'all') {
    if (e.target.checked) state.searchScopes = { all: true, text: false, links: false, notes: false, profiles: false, tasks: false };
    else state.searchScopes.all = false;
  } else {
    state.searchScopes[key] = !!e.target.checked;
    if (state.searchScopes[key]) state.searchScopes.all = false;
  }
  const hasSpecific = ['text', 'links', 'notes', 'profiles', 'tasks'].some((name) => state.searchScopes[name]);
  if (!hasSpecific) state.searchScopes = { all: true, text: false, links: false, notes: false, profiles: false, tasks: false };
  rerenderSearchResults();
}

function rerenderSearchResults() {
  const baseEntries = asArray(state.entryCache).filter((entry) => {
    if (state.activeFavoriteFilter && !entry.is_favorite) return false;
    if (state.activeTagFilter && !asTagArray(entry.tags).some((tag) => tag.id === state.activeTagFilter)) return false;
    return true;
  });
  state.searchStats = computeSearchStats(baseEntries);
  renderSearchPanel();
  renderEntries(state.entryCache, false);
}

function toggleSearchPanel() {
  if (state.currentMode !== 'entries') return;
  state.searchOpen = !state.searchOpen;
  if (!state.searchOpen) state.searchQuery = '';
  rerenderSearchResults();
}

function renderEntries(entries, trashMode = false) {
  const tbody = qs('#entriesBody');
  const tableWrap = qs('#entriesTableWrap');
  const tasksBoard = qs('#tasksBoard');
  const graphBoard = qs('#graphBoard');
  const profilesBoard = qs('#profilesBoard');
  const safeEntries = asArray(entries);
  if (!tbody) return;
  if (tableWrap) tableWrap.classList.toggle('hidden', state.currentMode === 'tasks' || state.currentMode === 'graph' || state.currentMode === 'profiles');
  if (tasksBoard) tasksBoard.classList.toggle('hidden', state.currentMode !== 'tasks');
  if (graphBoard) graphBoard.classList.toggle('hidden', state.currentMode !== 'graph');
  if (profilesBoard) profilesBoard.classList.toggle('hidden', state.currentMode !== 'profiles');
  tbody.innerHTML = '';
  const baseVisibleEntries = safeEntries.filter((entry) => {
    if (trashMode) return true;
    if (state.activeFavoriteFilter && !entry.is_favorite) return false;
    if (state.activeTagFilter && !asTagArray(entry.tags).some((tag) => tag.id === state.activeTagFilter)) return false;
    return true;
  });
  if (!trashMode && state.currentMode === 'entries') state.searchStats = computeSearchStats(baseVisibleEntries);
  const searchMatches = (!trashMode && state.currentMode === 'entries' && state.searchStats && state.searchStats.matchesByEntryId) ? state.searchStats.matchesByEntryId : {};
  const visibleEntries = (!trashMode && state.currentMode === 'entries' && state.searchStats && state.searchStats.query)
    ? baseVisibleEntries.filter((entry) => !!searchMatches[Number(entry.id)])
    : baseVisibleEntries;
  renderSearchPanel();
  if (!visibleEntries.length) {
    const emptyKey = (!trashMode && state.currentMode === 'entries' && state.searchStats && state.searchStats.query)
      ? 'searchNoResults'
      : (trashMode ? 'trashEmpty' : (state.activeFavoriteFilter ? 'noEntriesForFavorite' : (state.activeTagFilter ? 'noEntriesForTag' : 'noEntriesYet')));
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state">${escapeHtml(t(emptyKey))}</div></td></tr>`;
    return;
  }

  visibleEntries.forEach((entry, index) => {
    const tr = document.createElement('tr');
    const tags = asTagArray(entry.tags);
    const rowColor = [...tags].reverse().find((tag) => tag.color)?.color || '';
    if (rowColor) tr.style.setProperty('--entry-tag-color', rowColor);
    tr.className = [rowColor ? 'tagged-entry-row' : '', entry.is_favorite ? 'favorite-entry-row' : ''].filter(Boolean).join(' ');
    tr.dataset.entryId = String(entry.id);
    const textEncoded = encodeURIComponent(entry.text || '');
    const textAttr = escapeAttr(textEncoded);

    const links = entry.links?.length
      ? `<div class="link-list">${entry.links.map(link => {
          const urlEncoded = encodeURIComponent(link.url || '');
          const urlAttr = escapeAttr(urlEncoded);
          return `
            <div class="link-pill">
              <a href="${escapeAttr(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.url)}</a>
              <div class="link-actions side-actions">
                <button class="icon-btn" title="${escapeAttr(t('webArchiveTitle'))}" onclick="archiveLink('${urlAttr}')">🕸</button>
                <button class="icon-btn" title="${escapeAttr(t('copyLinkTitle'))}" onclick="copyEncoded('${urlAttr}', 'link', t('linkCopied'))">⧉</button>
              </div>
            </div>`;
        }).join('')}</div>`
      : `<span class="notes-preview">${escapeHtml(t('dash'))}</span>`;

    const noteButton = entry.notes
      ? `<div class="notes-preview">${escapeHtml(shortText(entry.notes, 140))}</div>
         <button class="notes-btn" title="${escapeAttr(t('notesOpenEditTitle'))}" onclick="openNotes(${entry.id}, '${escapeAttr(encodeURIComponent(entry.notes || ''))}')">📝 <span>${escapeHtml(t('note'))}</span></button>`
      : `<button class="notes-btn" title="${escapeAttr(t('notesAddTitle'))}" onclick="openNotes(${entry.id}, '')">📝 <span>${escapeHtml(t('note'))}</span></button>`;
    const taskButton = !trashMode ? `<button class="notes-btn task-btn compact-side-btn" title="${escapeAttr(t('tasks'))}" onclick="openTasksModal(${entry.id})">☑ <span class="task-btn-label">${escapeHtml(t('tasks'))}${taskButtonCounterHtml(entry.id)}</span></button>` : '';
    const profileButton = !trashMode ? `<button class="notes-btn profile-btn compact-side-btn" title="${escapeAttr(t('profileBaseIconTitle'))}" onclick="openProfileModal(${entry.id})">${iconSvg('user','btn-inline-icon')} <span>${escapeHtml(t('profile'))}</span><span class="profile-button-indicators ${profileIndicatorClass(entry.id)}">${profileIndicatorIcons(entry.id)}</span></button>` : '';
    const notes = `<div class="task-note-stack">${noteButton}<div class="task-note-row">${taskButton}${profileButton}</div></div>`;

    const dateParts = formatDateParts(entry.created_at);
    const textPreview = makePreviewText(entry.text, 1000);
    const favoriteBtn = `<button class="icon-btn favorite-toggle-btn ${entry.is_favorite ? 'active' : ''}" title="${escapeAttr(entry.is_favorite ? t('favoriteToggleRemoveTitle') : t('favoriteToggleAddTitle'))}" onclick="toggleFavorite(${entry.id}, ${entry.is_favorite ? 'false' : 'true'})">${iconSvg('bookmark','btn-inline-icon bookmark-icon')}</button>`;
    const entryMatch = searchMatches[Number(entry.id)] || null;
    const textBodyHtml = (state.searchStats && state.searchStats.query && entryMatch && entryMatch.text)
      ? highlightSearchTextHtml(textPreview.text, state.searchStats.query)
      : escapeHtml(textPreview.text);
    const whereHint = (!trashMode && state.currentMode === 'entries' && state.searchStats && state.searchStats.query && entryMatch)
      ? `<div class="search-where-hint">${escapeHtml(t('searchFoundIn', { where: searchMatchLabels(entryMatch) }))}</div>`
      : '';
    const textHtml = entry.text
      ? `<div class="text-content-wrap has-text">
          <button class="icon-btn text-copy-btn" title="${escapeAttr(t('copyTextTitle'))}" onclick="copyEncoded('${textAttr}', 'text', t('entryTextCopied'))">⧉</button>
          ${favoriteBtn}
          <div class="text-cell-body">${textBodyHtml}</div>
          ${whereHint}
          ${textPreview.truncated ? `<button class="notes-btn text-expand-btn" title="${escapeAttr(t('editTextTitle'))}" onclick="openEditModal(${entry.id}, '${textAttr}')"><span>${escapeHtml(t('expand'))}</span></button>` : ''}
        </div>`
      : `<div class="text-content-wrap no-text-content no-text">${favoriteBtn}<span class="notes-preview">${escapeHtml(t('dash'))}</span>${whereHint}</div>`;

    const tagsHtml = tags.length
      ? `<div class="entry-tags-stack">${tags.map((tag) => tagChipHtml(tag, true)).join('')}</div>`
      : `<div class="entry-tags-empty">${escapeHtml(t('noTagsAssigned'))}</div>`;
    const relationsButton = !trashMode ? `<button class="notes-btn entry-relations-btn" title="${escapeAttr(t('openRelationsTitle'))}" onclick="openRelationsModal(${entry.id})">${iconSvg('relation', 'btn-inline-icon')} <span>${escapeHtml(t('relations'))}</span></button><div class="entry-relations-indicators">${relationIndicatorHtml(entry.id)}</div>` : '';

    tr.innerHTML = `
      <td>${visibleEntries.length - index}</td>
      <td class="date-cell">
        <span class="date-part">${dateParts.date}</span><span class="time-part">${dateParts.time}</span>
        ${!trashMode ? `<button class="notes-btn entry-tags-btn" title="${escapeAttr(t('assignEntryTagsTitle'))}" onclick="openEntryTagsModal(${entry.id})">${iconSvg('tag', 'btn-inline-icon')} <span>${escapeHtml(t('tags'))}</span></button>${tagsHtml}${relationsButton}` : ''}
      </td>
      <td class="text-cell">${textHtml}</td>
      <td>${links}</td>
      <td>${notes}</td>
      <td>
        <div class="row-actions ${trashMode ? 'trash-actions' : ''}">
          ${trashMode ? `
            <button class="action-btn" title="${escapeAttr(t('restoreFromTrashTitle'))}" onclick="restoreEntry(${entry.id})">↺ <span>${escapeHtml(t('restore'))}</span></button>
            <button class="action-btn danger" title="${escapeAttr(t('deleteForeverTitle'))}" onclick="purgeEntry(${entry.id})">✖ <span>${escapeHtml(t('delete'))}</span></button>
          ` : `
            <button class="action-btn" title="${escapeAttr(t('editTextTitle'))}" onclick="openEditModal(${entry.id}, '${textAttr}')">✎ <span>${escapeHtml(t('edit'))}</span></button>
            <button class="action-btn danger" title="${escapeAttr(t('moveToTrashTitle'))}" onclick="trashEntry(${entry.id})">🗑 <span>${escapeHtml(t('delete'))}</span></button>
          `}
        </div>
      </td>`;
    tbody.appendChild(tr);

    if (entry.files?.length) {
      const attachRow = document.createElement('tr');
      attachRow.className = 'attachments-row';
      attachRow.dataset.entryId = String(entry.id);
      attachRow.innerHTML = `<td colspan="6"><div class="attachments-strip">
        ${entry.files.map(file => `
          <div class="attachment-card">
            ${imagePreview(file)}
            <div class="attachment-name">${escapeHtml(file.original_name)}</div>
            <div class="attachment-actions">
              <button class="icon-btn" title="${escapeAttr(t('openFileFolderTitle'))}" onclick="openAttachmentLocation(${file.id})">${escapeHtml(t('open'))}</button>
              <button class="icon-btn" title="${escapeAttr(t('showMetadataTitle'))}" onclick="showMetadata(${file.id})">${escapeHtml(t('metadataShort'))}</button>
            </div>
          </div>`).join('')}
      </div></td>`;
      tbody.appendChild(attachRow);
    }
  });

  if (state.pendingScrollEntryId) {
    const target = tbody.querySelector(`tr[data-entry-id="${CSS.escape(String(state.pendingScrollEntryId))}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      state.pendingScrollEntryId = null;
    }
  }
}

function normalizeDisplayText(text) {
  return String(text || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\u00A0/g, ' ')
    .replace(/(?:\n[\t \u00A0\f\v]*){3,}/g, '\n\n')
    .trim();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function loadRecent() {
  const projects = asArray(await api('/api/projects/recent'));
  state.recentProjectsCache = projects;
  const box = qs('#recentProjects');
  if (!box) return;
  box.innerHTML = '';
  if (!projects.length) {
    box.innerHTML = `<div class="empty-state">${escapeHtml(t('recentEmpty'))}</div>`;
    return;
  }
  projects.forEach((proj) => {
    const div = document.createElement('div');
    div.className = 'recent-item';
    div.innerHTML = `
      <div>
        <strong>${escapeHtml(proj.name)}</strong>
        <div class="subtitle mono">${escapeHtml(proj.path)}</div>
      </div>
      <button class="secondary-btn" title="${escapeAttr(t('openThisProjectTitle'))}">${escapeHtml(t('open'))}</button>
      <button class="ghost-btn" title="${escapeAttr(t('removeRecentTitle'))}">${escapeHtml(t('removeFromList'))}</button>
      <button class="danger-btn" title="${escapeAttr(t('deleteProjectFullTitle'))}">${escapeHtml(t('deleteFully'))}</button>`;
    div.children[1].onclick = async () => {
      await api('/api/projects/open', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: proj.path }) });
      pushStatus(t('projectOpened', { name: proj.name }));
      await loadCurrentProject();
    };
    div.children[2].onclick = async () => {
      await api('/api/projects/remove', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: proj.path }) });
      pushStatus(t('projectRemovedRecent', { name: proj.name }), 'warn');
      await loadRecent();
    };
    div.children[3].onclick = async () => {
      if (!confirm(t('deleteProjectConfirm', { name: proj.name }))) return;
      await api('/api/projects/delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: proj.path }) });
      pushStatus(t('projectDeletedFull', { name: proj.name }), 'warn');
      if (state.currentProject && state.currentProject.path === proj.path) {
        state.currentProject = null;
        showScreen('#projectsScreen');
      }
      await loadRecent();
    };
    box.appendChild(div);
  });
}


function updateFavoriteButtonState(btn, isFavorite, entryId) {
  if (!btn) return;
  btn.classList.toggle('active', !!isFavorite);
  btn.title = isFavorite ? t('favoriteToggleRemoveTitle') : t('favoriteToggleAddTitle');
  btn.setAttribute('onclick', `toggleFavorite(${entryId}, ${isFavorite ? 'false' : 'true'})`);
}

function taskButtonCounterHtml(entryId) {
  const stats = taskStats(tasksForEntryId(entryId));
  const hasImportantLeft = tasksForEntryId(entryId).some((task) => task.is_important && !task.is_done);
  const pending = stats.left;
  if (!pending) return '';
  return ` <span class="task-btn-count ${hasImportantLeft ? 'has-important-left' : ''}">(${pending})</span>`;
}

function refreshTaskButtonIndicators() {
  qsa('#entriesBody tr[data-entry-id]:not(.attachments-row)').forEach((row) => {
    const entryId = Number(row.dataset.entryId || 0);
    const btn = row.querySelector('.task-btn');
    if (!btn) return;
    const label = btn.querySelector('.task-btn-label');
    if (label) label.innerHTML = `${escapeHtml(t('tasks'))}${taskButtonCounterHtml(entryId)}`;
  });
}

function patchRenderedEntry(entry) {
  const tbody = qs('#entriesBody');
  if (!tbody || !entry) return false;
  const row = tbody.querySelector(`tr[data-entry-id="${entry.id}"]:not(.attachments-row)`);
  if (!row) return false;
  const tag = pickEntryColorTag(entry);
  row.className = [tag && tag.color ? 'tagged-entry-row' : '', entry.is_favorite ? 'favorite-entry-row' : ''].filter(Boolean).join(' ');
  row.style.removeProperty('--entry-tag-color');
  if (tag && tag.color) row.style.setProperty('--entry-tag-color', tag.color);

  const favBtn = row.querySelector('.favorite-toggle-btn');
  updateFavoriteButtonState(favBtn, entry.is_favorite, entry.id);

  const tagsCellBtn = row.querySelector('.entry-tags-btn');
  const tagsContainer = row.querySelector('.entry-tags-stack, .entry-tags-empty');
  if (tagsContainer) {
    const tags = tagsForEntry(entry);
    tagsContainer.outerHTML = tags.length
      ? `<div class="entry-tags-stack">${tags.map((tag) => tagChipHtml(tag, true)).join('')}</div>`
      : `<div class="entry-tags-empty">${escapeHtml(t('noTagsAssigned'))}</div>`;
  }
  const relationsHost = row.querySelector('.entry-relations-indicators');
  if (relationsHost) relationsHost.innerHTML = relationIndicatorHtml(entry.id);
  return true;
}

async function loadCurrentProject() {
  const data = await api('/api/project/current');
  state.currentProject = data.current;
  if (!state.currentProject) {
    state.statusReady = false;
    clearStatusFeed();
    showScreen('#projectsScreen');
    return;
  }
  qs('#projectTitle').textContent = state.currentProject.name;
  qs('#projectPath').textContent = state.currentProject.path;
  showScreen('#workspaceScreen');
  state.statusReady = true;
  updateBoardHeader();
  await loadTags().catch(() => { state.tags = []; renderTagFilters(); });
  await loadTasksCache().catch(() => { state.tasksCache = []; renderTagFilters(); });
  await loadProfilesCache().catch(() => { state.profilesCache = []; });
  await loadRelationsCache().catch(() => { state.relationsCache = []; });
  await loadGraphMetaCache().catch(() => { state.graphMetaCache = []; });
  if (state.currentMode === 'graph') { await refreshEntryCacheSilently(); renderGraphBoard(); renderEntries(state.entryCache, false); } else if (state.currentMode === 'profiles') { await refreshEntryCacheSilently(); await loadProfilesCache(); renderProfilesBoard(); renderEntries(state.entryCache, false); } else { await loadEntries(); }
}



async function toggleFavorite(entryId, favorite) {
  if (!state.currentProject) return;
  const id = Number(entryId);
  const nextFavorite = favorite === true || favorite === 'true' || favorite === 1 || favorite === '1';
  await api(`/api/project/entry/${id}/favorite`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ favorite: nextFavorite }),
  });
  const updateList = (arr) => asArray(arr).map((entry) => Number(entry.id) === id ? { ...entry, is_favorite: nextFavorite } : entry);
  state.entryCache = updateList(state.entryCache);
  state.trashCache = updateList(state.trashCache);
  renderTagFilters();
  const currentList = state.currentMode === 'trash' ? state.trashCache : state.entryCache;
  const entry = currentList.find((item) => Number(item.id) === id);
  const needsRerender = state.currentMode === 'trash' || !!state.activeTagFilter || !!state.activeFavoriteFilter;
  if (!needsRerender && entry && patchRenderedEntry(entry)) { if (state.relationsModalEntryId) renderRelationsModal(); return; }
  renderEntries(currentList, state.currentMode === 'trash');
  if (state.relationsModalEntryId) renderRelationsModal();
}
async function loadEntries() {
  state.currentMode = 'entries';
  state.attachmentPreviewNonce = Date.now();
  syncModeButtons();
  const entries = asArray(await api('/api/project/entries'));
  state.entryCache = entries;
  reconcileVideoShotsWithEntries(entries);
  renderTagFilters();
  updateBoardHeader();
  renderSearchPanel();
  renderEntries(entries, false);
  if (state.currentMode === 'graph') renderGraphBoard();
  refreshTaskButtonIndicators();
  refreshRelationIndicators();
  refreshProfileIndicators();
  if (state.relationsModalEntryId) renderRelationsModal();
  syncModeButtons();
}

async function loadTrash() {
  state.currentMode = 'trash';
  syncModeButtons();
  const entries = asArray(await api('/api/project/trash'));
  state.trashCache = entries;
  renderTagFilters();
  updateBoardHeader();
  renderSearchPanel();
  renderEntries(entries, true);
  if (state.currentMode === 'graph') renderGraphBoard();
  if (state.relationsModalEntryId) renderRelationsModal();
  syncModeButtons();
}

async function refreshEntryCacheSilently() {
  const entries = asArray(await api('/api/project/entries'));
  state.entryCache = entries;
  reconcileVideoShotsWithEntries(entries);
  return entries;
}

async function createProject() {
  const name = qs('#newProjectName').value.trim();
  const parent = state.selectedParentPath.trim();
  if (!name) return pushStatus(t('specifyProjectName'), 'warn');
  await api('/api/projects/create', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, parent_path: parent }) });
  await loadRecent();
  await loadCurrentProject();
  clearStatusFeed();
  pushStatus(t('projectCreated', { name }));
}

async function openProject() {
  const result = await pickDirectory(t('chooseProjectFolderTitle'));
  if (!result.path) return;
  await api('/api/projects/open', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: result.path }) });
  await loadRecent();
  await loadCurrentProject();
  clearStatusFeed();
  pushStatus(t('projectOpenedPath', { path: result.path }));
}

async function chooseParentFolder() {
  const result = await pickDirectory(t('chooseParentFolderTitle'));
  state.selectedParentPath = result.path || '';
  const btn = qs('#pickParentBtn');
  if (btn) {
    btn.textContent = state.selectedParentPath ? t('projectFolderPrefix', { path: state.selectedParentPath }) : t('chooseProjectFolderBtn');
  }
}

async function saveEntry() {
  const text = qs('#entryText').value;
  if (!text.trim() && !state.pendingFiles.length) {
    return pushStatus(t('addTextOrFiles'), 'warn');
  }
  const form = new FormData();
  form.append('text', text);
  state.pendingFiles.forEach((file) => form.append('files', file));
  form.append('hidden_links', JSON.stringify(state.pendingHiddenLinks || []));
  const waitItem = pushStatus(t('uploadWait'));
  setSaveEntryPending(true);
  try {
    await api('/api/project/entries', { method: 'POST', body: form });
    const savedFilesCount = state.pendingFiles.length;
    clearComposer(false);
    setPendingFilesStatus(0);
    if (waitItem) waitItem.remove();
    if (savedFilesCount > 0) {
      pushStatus(t('filesAddedToEntry', { count: savedFilesCount }));
    }
    pushStatus(t('entrySaved'));
    if (state.currentMode === 'graph') { await refreshEntryCacheSilently(); renderGraphBoard(); renderEntries(state.entryCache, false); } else if (state.currentMode === 'profiles') { await refreshEntryCacheSilently(); await loadProfilesCache(); renderProfilesBoard(); renderEntries(state.entryCache, false); } else { await loadEntries(); }
  } finally {
    if (waitItem && waitItem.isConnected) waitItem.remove();
    setSaveEntryPending(false);
  }
}

function clearComposer(push = true) {
  qs('#entryText').value = '';
  state.pendingFiles = [];
  state.pendingHiddenLinks = [];
  renderPendingFiles();
  setPendingFilesStatus(0);
  if (push) pushStatus(t('composerCleared'), 'warn');
}

function uniqueStrings(items) {
  const out = [];
  const seen = new Set();
  (items || []).forEach((item) => {
    const value = String(item || '').trim();
    if (!value || seen.has(value)) return;
    seen.add(value);
    out.push(value);
  });
  return out;
}

function mergePendingHiddenLinks(urls) {
  state.pendingHiddenLinks = uniqueStrings([...(state.pendingHiddenLinks || []), ...(urls || [])]);
}

function extractLinksFromHtml(html) {
  if (!html) return [];
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return uniqueStrings(Array.from(doc.querySelectorAll('a[href]')).map((a) => a.getAttribute('href') || ''));
  } catch {
    return [];
  }
}

function plainTextFromHtml(html) {
  if (!html) return '';
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return (doc.body?.innerText || doc.body?.textContent || '').trim();
  } catch {
    return '';
  }
}

function fileNameFromClipboard(file, index = 0) {
  const ext = (file.type && file.type.includes('/')) ? file.type.split('/')[1].replace(/[^a-z0-9]+/gi, '') : 'bin';
  const stamp = new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);
  return `clipboard-${stamp}-${index + 1}.${ext || 'bin'}`;
}

function insertTextAtCursor(el, text) {
  if (!el) return;
  const start = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? el.value.length;
  const before = el.value.slice(0, start);
  const after = el.value.slice(end);
  el.value = `${before}${text}${after}`;
  const caret = start + text.length;
  el.setSelectionRange(caret, caret);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

function setTopCollapsed(collapsed) {
  state.topCollapsed = !!collapsed;
  const row = qs('.workspace-top-row');
  const btn = qs('#toggleTopRowBtn');
  if (!row || !btn) return;
  row.classList.toggle('collapsed', state.topCollapsed);
  btn.setAttribute('aria-expanded', String(!state.topCollapsed));
  btn.setAttribute('title', state.topCollapsed ? t('expandTopPanelTitle') : t('collapseTopPanelTitle'));
  btn.innerHTML = state.topCollapsed ? '▾' : '▴';
}

function toggleTopCollapsed() {
  setTopCollapsed(!state.topCollapsed);
}

function handleDrop(files) {
  if (!files || !files.length) return;
  state.pendingFiles.push(...Array.from(files));
  renderPendingFiles();
  setPendingFilesStatus(state.pendingFiles.length);
}

async function openFolder() {
  await api('/api/project/open-folder');
  pushStatus(t('projectFolderOpened'));
}

async function trashEntry(entryId) {
  await api(`/api/project/entry/${entryId}/trash`, { method: 'POST' });
  pushStatus(t('movedToTrash', { id: entryId }), 'warn');
  await refreshEntryCacheSilently();
  if (state.currentMode === 'graph') { await refreshEntryCacheSilently(); renderGraphBoard(); renderEntries(state.entryCache, false); } else if (state.currentMode === 'profiles') { await refreshEntryCacheSilently(); await loadProfilesCache(); renderProfilesBoard(); renderEntries(state.entryCache, false); } else { await loadEntries(); }
}

async function restoreEntry(entryId) {
  await api(`/api/project/entry/${entryId}/restore`, { method: 'POST' });
  pushStatus(t('restoredEntry', { id: entryId }));
  await refreshEntryCacheSilently();
  await loadTrash();
  if (state.videoPlayer) renderVideoShotLog();
}

async function purgeEntry(entryId) {
  if (!(await showConfirmDialog(t('deleteEntryConfirm', { id: entryId })))) return;
  await api(`/api/project/entry/${entryId}/purge`, { method: 'POST' });
  pushStatus(t('deletedForever', { id: entryId }), 'error');
  await refreshEntryCacheSilently();
  await loadTrash();
  if (state.videoPlayer) renderVideoShotLog();
}

async function emptyTrash() {
  if (!(await showConfirmDialog(t('emptyTrashConfirm')))) return;
  await api('/api/project/trash', { method: 'POST' });
  pushStatus(t('trashEmptied'), 'warn');
  await refreshEntryCacheSilently();
  await loadTrash();
  if (state.videoPlayer) renderVideoShotLog();
}

function openNotes(entryId, currentEncoded) {
  state.noteEntryId = entryId;
  qs('#noteModalText').value = decodeURIComponent(currentEncoded || '');
  qs('#noteModal').classList.remove('hidden');
}

async function saveNotes() {
  if (!state.noteEntryId) return;
  await api(`/api/project/entry/${state.noteEntryId}/notes`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ notes: qs('#noteModalText').value }) });
  qs('#noteModal').classList.add('hidden');
  pushStatus(t('noteUpdated', { id: state.noteEntryId }));
  if (state.currentMode === 'graph') { await refreshEntryCacheSilently(); renderGraphBoard(); renderEntries(state.entryCache, false); } else if (state.currentMode === 'profiles') { await refreshEntryCacheSilently(); await loadProfilesCache(); renderProfilesBoard(); renderEntries(state.entryCache, false); } else { await loadEntries(); }
}

function openEditModal(entryId, currentEncoded) {
  state.editEntryId = entryId;
  qs('#editModalText').value = decodeURIComponent(currentEncoded || '');
  qs('#editModal').classList.remove('hidden');
}

async function saveEditedText() {
  if (!state.editEntryId) return;
  await api(`/api/project/entry/${state.editEntryId}/text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: qs('#editModalText').value })
  });
  qs('#editModal').classList.add('hidden');
  pushStatus(t('entryTextUpdated', { id: state.editEntryId }));
  if (state.currentMode === 'graph') { await refreshEntryCacheSilently(); renderGraphBoard(); renderEntries(state.entryCache, false); } else if (state.currentMode === 'profiles') { await refreshEntryCacheSilently(); await loadProfilesCache(); renderProfilesBoard(); renderEntries(state.entryCache, false); } else { await loadEntries(); }
}

async function showMetadata(attachmentId) {
  const meta = await api(`/api/project/attachment/${attachmentId}/meta`);
  const modal = qs('#metadataModal');
  const title = qs('#metadataModalTitle');
  const body = qs('#metadataModalBody');
  if (!modal || !body || !title) return;
  title.textContent = t('fileMetadata');
  body.textContent = JSON.stringify(meta, null, 2);
  modal.classList.remove('hidden');
}

async function openAttachmentLocation(attachmentId) {
  await api(`/api/project/attachment/${attachmentId}/open`);
  pushStatus(t('selectedFileFolderOpened'));
}

function openImagePreview(attachmentId, title = t('imagePreview')) {
  const modal = qs('#imagePreviewModal');
  const img = qs('#imagePreviewEl');
  const titleEl = qs('#imagePreviewTitle');
  if (!modal || !img || !titleEl) return;
  titleEl.textContent = title || t('imagePreview');
  img.src = `/api/project/attachment/${attachmentId}/view`;
  img.alt = title || t('imagePreview');
  modal.classList.remove('hidden');
  state.imagePreviewOpen = true;
}

function closeImagePreview() {
  const modal = qs('#imagePreviewModal');
  const img = qs('#imagePreviewEl');
  if (img) img.src = '';
  if (modal) modal.classList.add('hidden');
  state.imagePreviewOpen = false;
}

async function copyEncoded(encoded, kind = 'text', message = t('textCopied')) {
  const text = decodeURIComponent(encoded || '');
  await navigator.clipboard.writeText(text);
  pushStatus(message);
}

function archiveLink(encodedUrl) {
  const url = decodeURIComponent(encodedUrl || '');
  window.open(`https://web.archive.org/save/${url}`, '_blank');
  pushStatus(t('webArchiveOpened'));
}


async function loadTags() {
  state.tags = asArray(await api('/api/project/tags'));
  renderTagFilters();
  syncModeButtons();
  renderTagsList();
  renderTagColorOptions();
  renderTagIconOptions();
}


function syncModeButtons() {
  const entriesBtn = qs('#showEntriesBtn');
  const trashBtn = qs('#showTrashBtn');
  const tasksBtn = qs('#showTaskListBtn');
  const graphBtn = qs('#showGraphBtn');
  const profilesBtn = qs('#showProfilesBtn');
  if (!entriesBtn || !trashBtn || !tasksBtn || !graphBtn || !profilesBtn) return;
  entriesBtn.classList.toggle('active-tab', state.currentMode === 'entries');
  trashBtn.classList.toggle('active-tab', state.currentMode === 'trash');
  tasksBtn.classList.toggle('active-tab', state.currentMode === 'tasks');
  graphBtn.classList.toggle('active-tab', state.currentMode === 'graph');
  profilesBtn.classList.toggle('active-tab', state.currentMode === 'profiles');

  let trashStack = qs('#trashModeStack');
  if (!trashStack) {
    trashStack = document.createElement('div');
    trashStack.id = 'trashModeStack';
    trashStack.className = 'trash-mode-stack';
    trashBtn.insertAdjacentElement('afterend', trashStack);
    trashStack.appendChild(trashBtn);
  } else if (trashBtn.parentElement !== trashStack) {
    trashStack.prepend(trashBtn);
  }
  let emptyBtn = qs('#emptyTrashBtn');
  if (!emptyBtn) {
    emptyBtn = document.createElement('button');
    emptyBtn.id = 'emptyTrashBtn';
    emptyBtn.className = 'ghost-btn danger hidden';
    trashStack.appendChild(emptyBtn);
  } else if (emptyBtn.parentElement !== trashStack) {
    trashStack.appendChild(emptyBtn);
  }
  const trashModeActive = state.currentMode === 'trash';
  emptyBtn.textContent = t('emptyTrash');
  emptyBtn.title = t('emptyTrashTitle');
  emptyBtn.disabled = !trashModeActive || !asArray(state.trashCache).length;
  emptyBtn.classList.toggle('hidden', !trashModeActive);
  emptyBtn.style.display = trashModeActive ? '' : 'none';
  trashStack.classList.toggle('trash-mode-active', trashModeActive);
  trashStack.classList.toggle('trash-mode-inactive', !trashModeActive);
  emptyBtn.onclick = () => { if (!emptyBtn.disabled) emptyTrash(); };
}

function taskStats(tasks) {
  const safe = asArray(tasks);
  const total = safe.length;
  const important = safe.filter((task) => task.is_important).length;
  const done = safe.filter((task) => task.is_done).length;
  return { total, important, done, left: total - done };
}

function tasksVisibleInProjectViews() {
  const visibleEntryIds = new Set(asArray(state.entryCache).map((entry) => Number(entry.id)).filter((id) => Number.isFinite(id) && id > 0));
  return state.tasksCache.filter((task) => task.entry_id == null || visibleEntryIds.has(Number(task.entry_id)));
}

function renderTaskStatsBar() {
  const box = qs('#tagFilters');
  if (!box) return;
  const stats = taskStats(tasksVisibleInProjectViews());
  box.innerHTML = `
    <div class="task-stats-grid">
      <div class="task-stat-card"><div class="task-stat-label">${escapeHtml(t('taskStatsTotal'))}</div><div class="task-stat-value">${stats.total}</div></div>
      <div class="task-stat-card"><div class="task-stat-label">${escapeHtml(t('taskStatsImportant'))}</div><div class="task-stat-value">${stats.important}</div></div>
      <div class="task-stat-card"><div class="task-stat-label">${escapeHtml(t('taskStatsDone'))}</div><div class="task-stat-value">${stats.done}</div></div>
      <div class="task-stat-card"><div class="task-stat-label">${escapeHtml(t('taskStatsLeft'))}</div><div class="task-stat-value">${stats.left}</div></div>
    </div>`;
}

function renderTagFilters() {
  const box = qs('#tagFilters');
  if (!box) return;
  syncModeButtons();
  if (state.currentMode === 'tasks') {
    renderSearchPanel();
    renderTaskStatsBar();
    return;
  }
  if (state.currentMode === 'graph' || state.currentMode === 'profiles' || state.currentMode === 'trash') {
    renderSearchPanel();
    box.innerHTML = '';
    return;
  }
  box.innerHTML = '';
  const resetBtn = document.createElement('button');
  resetBtn.className = `tag-filter-btn ${(state.activeTagFilter || state.activeFavoriteFilter) ? '' : 'active'}`;
  resetBtn.textContent = t('reset');
  resetBtn.onclick = () => {
    state.activeTagFilter = null;
    state.activeFavoriteFilter = false;
    renderTagFilters();
    renderEntries(state.currentMode === 'trash' ? state.trashCache : state.entryCache, state.currentMode === 'trash');
  };
  box.appendChild(resetBtn);

  const favBtn = document.createElement('button');
  favBtn.className = `tag-filter-btn favorite-filter-btn ${state.activeFavoriteFilter ? 'active' : ''}`;
  favBtn.title = t('favoriteFilterTitle');
  favBtn.innerHTML = `${iconSvg('bookmark','btn-inline-icon bookmark-icon')}<span>${escapeHtml(t('favoriteFilterLabel'))}</span>`;
  favBtn.onclick = () => {
    state.activeFavoriteFilter = !state.activeFavoriteFilter;
    state.activeTagFilter = null;
    renderTagFilters();
    renderEntries(state.currentMode === 'trash' ? state.trashCache : state.entryCache, state.currentMode === 'trash');
  };
  box.appendChild(favBtn);

  asTagArray(state.tags).forEach((tag) => {
    const btn = document.createElement('button');
    btn.className = `tag-filter-btn ${state.activeTagFilter === tag.id ? 'active' : ''}`;
    if (tag.color) btn.style.setProperty('--tag-color', tag.color);
    btn.title = tag.name || '';
    btn.innerHTML = `${tagIconGlyph(tag.icon) ? `<span class="tag-filter-icon">${tagIconHtml(tag.icon, 'tag-svg-icon')}</span>` : ''}<span>${escapeHtml(shortTagName(tag.name))}</span>`;
    btn.onclick = () => {
      state.activeTagFilter = tag.id;
      state.activeFavoriteFilter = false;
      renderTagFilters();
      renderEntries(state.currentMode === 'trash' ? state.trashCache : state.entryCache, state.currentMode === 'trash');
    };
    box.appendChild(btn);
  });
}

function updateBoardHeader() {
  const title = qs('#boardTitle');
  const subtitle = qs('#boardSubtitle');
  if (!title) return;
  if (state.currentMode === 'tasks') title.textContent = t('taskList');
  else if (state.currentMode === 'graph') title.textContent = t('graphTitle');
  else if (state.currentMode === 'profiles') title.textContent = t('profilesSummaryTitle');
  else title.textContent = t('projectJournal');
  if (subtitle) {
    if (state.currentMode === 'profiles') {
      subtitle.textContent = t('profilesSummaryHint');
      subtitle.classList.remove('hidden');
    } else {
      subtitle.textContent = '';
      subtitle.classList.add('hidden');
    }
  }
}

function normalizeTask(task) {
  const rawEntryId = task && task.entry_id;
  const entryId = rawEntryId === null || rawEntryId === undefined || rawEntryId === '' ? null : Number(rawEntryId);
  return {
    ...task,
    id: Number(task?.id || 0),
    entry_id: Number.isFinite(entryId) ? entryId : null,
    text: String(task?.text || ''),
    is_done: !!task?.is_done,
    is_important: !!task?.is_important,
    position: Number(task?.position || 0),
  };
}

function normalizeTasks(tasks) {
  return asArray(tasks).map(normalizeTask);
}

function tasksForEntryId(entryId) {
  const id = Number(entryId);
  return state.tasksCache.filter((task) => Number(task.entry_id) === id);
}

function projectTasksOnly() {
  return state.tasksCache.filter((task) => task.entry_id == null);
}

function updateTaskInCache(task) {
  const normalized = normalizeTask(task);
  const idx = state.tasksCache.findIndex((item) => item.id === normalized.id);
  if (idx >= 0) state.tasksCache[idx] = normalized;
  else state.tasksCache.push(normalized);
}

function removeTaskFromCache(taskId) {
  const id = Number(taskId);
  state.tasksCache = state.tasksCache.filter((task) => task.id !== id);
}

function replaceTasksForEntry(entryId, tasks) {
  const id = Number(entryId);
  state.tasksCache = state.tasksCache.filter((task) => Number(task.entry_id) !== id).concat(normalizeTasks(tasks));
}

function replaceProjectTasks(tasks) {
  state.tasksCache = state.tasksCache.filter((task) => task.entry_id != null).concat(normalizeTasks(tasks));
}

async function loadTasksCache() {
  state.tasksCache = normalizeTasks(await api('/api/project/tasks'));
  renderTagFilters();
  if (state.currentMode === 'tasks') renderTasksBoard();
  if (state.tasksModalEntryId) renderTasksModal();
}

function normalizeProfileField(item) {
  return {
    id: Number(item?.id || 0),
    profile_id: Number(item?.profile_id || 0),
    field_key: String(item?.field_key || ''),
    label: String(item?.label || ''),
    value: String(item?.value || ''),
    is_custom: !!item?.is_custom,
    position: Number(item?.position || 0),
  };
}

function normalizeProfile(item) {
  return {
    id: Number(item?.id || 0),
    entry_id: item?.entry_id == null ? null : Number(item.entry_id),
    type: String(item?.type || ''),
    created_at: String(item?.created_at || ''),
    updated_at: String(item?.updated_at || ''),
    fields: asArray(item?.fields).map(normalizeProfileField),
    has_data: !!item?.has_data,
    is_standalone: item?.entry_id == null,
    is_important: !!item?.is_important,
  };
}

function normalizeProfiles(items) { return asArray(items).map(normalizeProfile).filter((item) => item.id > 0); }
function profileForEntry(entryId, type) { return state.profilesCache.find((p) => Number(p.entry_id) === Number(entryId) && p.type === type) || null; }
function replaceProfileInCache(item) { const p = normalizeProfile(item); const idx = state.profilesCache.findIndex((row) => row.id === p.id); if (idx >= 0) state.profilesCache[idx] = p; else state.profilesCache.push(p); }
async function loadProfilesCache() { state.profilesCache = normalizeProfiles(await api('/api/project/profiles')); refreshProfileIndicators(); if (state.profileModalEntryId) renderProfileModal(); }
function profileHasFilledField(profile) { return !!profile && asArray(profile.fields).some((field) => String(field.value || '').trim() !== ''); }
function profileStatusForEntry(entryId) { return { person: profileHasFilledField(profileForEntry(entryId, 'person')), company: profileHasFilledField(profileForEntry(entryId, 'company')) }; }
function profileIndicatorClass(entryId) { const st = profileStatusForEntry(entryId); const count = (st.person ? 1 : 0) + (st.company ? 1 : 0); return count > 1 ? 'double' : count === 1 ? 'single' : 'empty'; }
function profileIndicatorIcons(entryId) { const st = profileStatusForEntry(entryId); let out=''; if (st.person) out += `<span class="profile-indicator-icon" title="${escapeAttr(t('profilePersonFilled'))}">${iconSvg('user','btn-inline-icon')}</span>`; if (st.company) out += `<span class="profile-indicator-icon" title="${escapeAttr(t('profileCompanyFilled'))}">${iconSvg('company','btn-inline-icon')}</span>`; return out; }
function refreshProfileIndicators() { qsa('tr[data-entry-id]').forEach((row)=>{ const host=row.querySelector('.profile-button-indicators'); if (!host) return; const entryId = Number(row.dataset.entryId||0); host.className = `profile-button-indicators ${profileIndicatorClass(entryId)}`; host.innerHTML = profileIndicatorIcons(entryId); }); }

function visibleProfilesForSummary(type) {
  return state.profilesCache.filter((p) => p.type === type && ((p.entry_id == null && (profileHasFilledField(p) || state.profileSummaryVisibleIds[p.id])) || (p.entry_id != null && profileHasFilledField(p))));
}

function standardProfileFields(profile) {
  const baseKeys = new Set(profileBaseFields(profile.type).map((field) => field.key));
  return orderedProfileFields(profile).filter((field) => baseKeys.has(field.field_key));
}

function customProfileFields(profile) {
  const baseKeys = new Set(profileBaseFields(profile.type).map((field) => field.key));
  return orderedProfileFields(profile).filter((field) => !baseKeys.has(field.field_key));
}

function profileEntryLinkLabel(profile) {
  if (profile.entry_id == null) return '';
  return t('profileLinkedEntry', { number: entryDisplayNumber(profile.entry_id) });
}

function profileSaveUrl(profile) {
  return profile.entry_id == null
    ? `/api/project/profile-record/${profile.id}/fields`
    : `/api/project/profile/${profile.entry_id}/${profile.type}/fields`;
}

function profileCustomUrl(profile) {
  return profile.entry_id == null
    ? `/api/project/profile-record/${profile.id}/custom`
    : `/api/project/profile/${profile.entry_id}/${profile.type}/custom`;
}

function queueProfileFieldSaveForProfile(profile, fieldKey, label, value, isCustom, position) {
  if (!profile || !profile.id) return;
  const key = `${profile.id}:${fieldKey}`;
  if (state.activeProfileSaveTimers[key]) clearTimeout(state.activeProfileSaveTimers[key]);
  state.activeProfileSaveTimers[key] = setTimeout(() => {
    delete state.activeProfileSaveTimers[key];
    state.profileSaveChain = (state.profileSaveChain || Promise.resolve())
      .catch(() => null)
      .then(async () => {
        const updated = await api(profileSaveUrl(profile), { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ field_key: fieldKey, label, value, is_custom: isCustom, position }) });
        replaceProfileInCache(updated);
        if (updated && updated.entry_id == null) state.profileSummaryVisibleIds[updated.id] = true;
        refreshProfileIndicators();
      })
      .catch((err) => { pushStatus(err.message || String(err), 'error'); });
  }, 450);
}

async function addCustomFieldToProfile(profileId) {
  const profile = state.profilesCache.find((p) => p.id === Number(profileId));
  if (!profile) return;
  const label = await showPromptDialog(t('profilePromptLabel'), '');
  if (!label || !label.trim()) return;
  await api(profileCustomUrl(profile), { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ label: label.trim() }) });
  await loadProfilesCache();
  state.profileSummaryExpanded[Number(profileId)] = true;
  if (state.currentMode === 'profiles') renderProfilesBoard();
  pushStatus(t('profileFieldAdded'));
}

async function deleteProfileSummary(profileId) {
  const ok = await showConfirmDialog(t('profileDeleteConfirm'));
  if (!ok) return;
  await api(`/api/project/profile-record/${profileId}/delete`, { method:'POST' });
  state.profilesCache = state.profilesCache.filter((p) => p.id !== Number(profileId));
  delete state.profileSummaryExpanded[profileId];
  delete state.profileSummaryVisibleIds[profileId];
  refreshProfileIndicators();
  renderProfilesBoard();
  pushStatus(t('profileDeleted'));
}

async function createStandaloneProfile(type) {
  const created = await api('/api/project/profiles', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type }) });
  replaceProfileInCache(created);
  state.profileSummaryVisibleIds[created.id] = true;
  renderProfilesBoard();
  pushStatus(t(type === 'person' ? 'profileProjectAddedPerson' : 'profileProjectAddedCompany'));
}

async function toggleProfileImportant(profileId) {
  const profile = state.profilesCache.find((p) => p.id === Number(profileId));
  if (!profile) return;
  const updated = await api(`/api/project/profile-record/${profile.id}/important`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ important: !profile.is_important }) });
  replaceProfileInCache(updated);
  renderProfilesBoard();
}

function toggleProfileSummaryExpanded(profileId) {
  const id = Number(profileId);
  state.profileSummaryExpanded[id] = !state.profileSummaryExpanded[id];
  renderProfilesBoard();
}

function profileSummaryCardHtml(profile) {
  const standard = standardProfileFields(profile);
  const customs = customProfileFields(profile);
  const expanded = !!state.profileSummaryExpanded[profile.id];
  const source = profile.entry_id == null
    ? `<div class="profile-summary-source muted">${escapeHtml(t('profileStandalone'))}</div>`
    : `<button class="profile-summary-link" type="button" onclick="jumpToEntry(${profile.entry_id}); return false;">${escapeHtml(profileEntryLinkLabel(profile))}</button>`;
  const rowHtml = (field) => `<div class="profile-summary-row ${field.is_custom ? 'profile-summary-row-custom' : ''}"><div class="profile-summary-label">${escapeHtml(field.label)}</div><div class="profile-summary-value-wrap"><textarea class="profile-summary-editor" rows="1" oninput="autoResizeTaskEditor(this); queueProfileFieldSaveForProfile(state.profilesCache.find(p=>p.id===${profile.id}), '${escapeAttr(field.field_key)}', '${escapeAttr(field.label)}', this.value, ${field.is_custom ? 'true' : 'false'}, ${field.position})">${escapeHtml(field.value || '')}</textarea>${field.is_custom ? `<button class="icon-btn" type="button" title="${escapeAttr(t('profileRenameField'))}" onclick="renameProfileField(${field.id}, '${escapeAttr(field.label)}')">✎</button><button class="icon-btn danger" type="button" title="${escapeAttr(t('profileDeleteField'))}" onclick="deleteProfileField(${field.id})">🗑</button>` : ''}</div></div>`;
  const expandBtn = customs.length ? `<button class="ghost-btn small-btn" type="button" onclick="toggleProfileSummaryExpanded(${profile.id})">${escapeHtml(t(expanded ? 'profileCollapseCustom' : 'profileExpandCustom'))}</button>` : '';
  return `<div class="profile-summary-card ${profile.is_important ? 'important' : ''}"><div class="profile-summary-top"><div class="profile-summary-main">${source}</div><button class="icon-btn profile-summary-important" type="button" title="${escapeAttr(t('profileImportantTitle'))}" onclick="toggleProfileImportant(${profile.id}).catch((e)=>pushStatus(e.message,'error'))">${iconSvg('bookmark','btn-inline-icon bookmark-icon')}</button></div><div class="profile-summary-fields">${standard.map(rowHtml).join('')}${expanded ? customs.map(rowHtml).join('') : ''}</div><div class="profile-summary-actions"><button class="ghost-btn small-btn" type="button" onclick="copyProfileById(${profile.id})" title="${escapeAttr(t('profileCopyTitle'))}">⧉</button><button class="ghost-btn small-btn" type="button" title="${escapeAttr(t('profileAddFieldTitle'))}" onclick="addCustomFieldToProfile(${profile.id}).catch((e)=>pushStatus(e.message,'error'))">${escapeHtml(t('profileAddField'))}</button>${expandBtn}<button class="ghost-btn danger small-btn" type="button" title="${escapeAttr(t('profileDeleteProfileTitle'))}" onclick="deleteProfileSummary(${profile.id}).catch((e)=>pushStatus(e.message,'error'))">${escapeHtml(t('delete'))}</button></div></div>`;
}

function renderProfilesSummaryColumn(type, titleKey, emptyKey) {
  const items = visibleProfilesForSummary(type);
  const addTitleKey = type === 'person' ? 'profilesAddPersonTitle' : 'profilesAddCompanyTitle';
  return `<div class="profiles-board-column"><div class="profiles-board-column-header"><div class="tasks-board-title">${escapeHtml(t(titleKey))}</div><button class="ghost-btn" type="button" title="${escapeAttr(t(addTitleKey))}" onclick="createStandaloneProfile('${type}')">${escapeHtml(t(type === 'person' ? 'profilesAddPerson' : 'profilesAddCompany'))}</button></div>${items.length ? `<div class="profiles-board-cards">${items.map(profileSummaryCardHtml).join('')}</div>` : `<div class="tasks-board-empty">${escapeHtml(t(emptyKey))}</div>`}</div>`;
}

function renderProfilesBoard() {
  const board = qs('#profilesBoard');
  if (!board) return;
  if (state.currentMode !== 'profiles') { board.classList.add('hidden'); return; }
  board.classList.remove('hidden');
  board.innerHTML = `<div class="tasks-board-grid profiles-board-grid">${renderProfilesSummaryColumn('person', 'profilesPeople', 'profilesPeopleEmpty')}${renderProfilesSummaryColumn('company', 'profilesCompanies', 'profilesCompaniesEmpty')}</div>`;
  qsa('#profilesBoard .profile-summary-editor').forEach(autoResizeTaskEditor);
}

async function copyProfileById(profileId) {
  const profile = state.profilesCache.find((p) => p.id === Number(profileId));
  if (!profile) return;
  const lines = orderedProfileFields(profile).filter((field) => String(field.value || '').trim() !== '').map((field) => `${field.label}: ${field.value}`);
  if (!lines.length) return;
  try { await navigator.clipboard.writeText(lines.join('\n')); }
  catch { const ta = document.createElement('textarea'); ta.value = lines.join('\n'); document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
  pushStatus(t('profileCopied'));
}

async function loadProfilesMode() {
  state.currentMode = 'profiles';
  state.activeTagFilter = null;
  state.activeFavoriteFilter = false;
  await loadProfilesCache();
  renderTagFilters();
  updateBoardHeader();
  renderProfilesBoard();
  renderSearchPanel();
  renderEntries(state.entryCache, false);
}

function profileBaseFields(type) {
  if (type === 'company') return [
    { key:'name', label:t('profileCompanyName') },
    { key:'tax_number', label:t('profileTaxNumber') },
    { key:'registry_number', label:t('profileRegistryNumber') },
    { key:'registry_link', label:t('profileRegistryLink') },
    { key:'website', label:t('profileWebsite') },
    { key:'legal_address', label:t('profileLegalAddress') },
    { key:'director', label:t('profileDirector') },
    { key:'founders', label:t('profileFounders') },
  ];
  return [
    { key:'fio', label:t('profileFio') },
    { key:'birth_date', label:t('profileBirthDate') },
    { key:'birth_place', label:t('profileBirthPlace') },
    { key:'phone', label:t('profilePhone') },
    { key:'email', label:t('profileEmail') },
    { key:'address', label:t('profileAddress') },
    { key:'workplace', label:t('profileWork') },
    { key:'transport', label:t('profileTransport') },
  ];
}
function orderedProfileFields(profile) {
  const existing = new Map(asArray(profile?.fields).map((field) => [field.field_key, field]));
  const rows = profileBaseFields(profile?.type).map((base, index) => {
    const field = existing.get(base.key);
    return field ? { ...field, label: base.label, position: index + 1, is_custom:false } : { id:0, profile_id:Number(profile?.id||0), field_key:base.key, label:base.label, value:'', is_custom:false, position:index+1 };
  });
  const customs = asArray(profile?.fields).filter((field) => field.is_custom).sort((a,b)=>(a.position-b.position)||(a.id-b.id));
  return rows.concat(customs);
}
function profileCopyText(profile) { return orderedProfileFields(profile).filter((field)=>String(field.value||'').trim()!=='').map((field)=>`${field.label}: ${String(field.value||'').trim()}`).join('\n'); }


function normalizeGraphMeta(item) {
  return {
    entry_id: Number(item?.entry_id || 0),
    title: String(item?.title || ''),
    pos_x: Number(item?.pos_x || 0),
    pos_y: Number(item?.pos_y || 0),
  };
}

function normalizeGraphMetaList(items) {
  return asArray(items).map(normalizeGraphMeta).filter((item) => item.entry_id > 0);
}

function graphMetaForEntry(entryId) {
  return state.graphMetaCache.find((item) => Number(item.entry_id) === Number(entryId)) || null;
}

function updateGraphMetaCache(item) {
  const meta = normalizeGraphMeta(item);
  const idx = state.graphMetaCache.findIndex((row) => row.entry_id === meta.entry_id);
  if (idx >= 0) state.graphMetaCache[idx] = meta;
  else state.graphMetaCache.push(meta);
}

async function loadGraphMetaCache() {
  state.graphMetaCache = normalizeGraphMetaList(await api('/api/project/graph/meta'));
  if (state.currentMode === 'graph') renderGraphBoard();
}

function normalizeRelation(rel) {
  return {
    ...rel,
    id: Number(rel?.id || 0),
    source_entry_id: Number(rel?.source_entry_id || 0),
    target_entry_id: Number(rel?.target_entry_id || 0),
  };
}

function normalizeRelations(list) {
  return asArray(list).map(normalizeRelation).filter((rel) => rel.source_entry_id > 0 && rel.target_entry_id > 0);
}

function relationsForEntryId(entryId) {
  const id = Number(entryId);
  return state.relationsCache.filter((rel) => rel.source_entry_id === id);
}

function relationTargetIdsForEntry(entryId) {
  return relationsForEntryId(entryId).map((rel) => rel.target_entry_id);
}

function visibleRelationTargetIdsForEntry(entryId) {
  const visible = new Set(asArray(state.entryCache).map((entry) => Number(entry.id)));
  return relationTargetIdsForEntry(entryId).filter((id) => visible.has(Number(id)));
}

function replaceRelationsForEntry(entryId, relations) {
  const id = Number(entryId);
  state.relationsCache = state.relationsCache.filter((rel) => rel.source_entry_id !== id).concat(normalizeRelations(relations));
}

async function loadRelationsCache() {
  state.relationsCache = normalizeRelations(await api('/api/project/relations'));
  refreshRelationIndicators();
  if (state.relationsModalEntryId) renderRelationsModal();
}


async function openProfileModal(entryId, initialTab = null) {
  state.profileModalEntryId = Number(entryId);
  if (initialTab) state.profileModalTab = initialTab;
  await ensureEntryProfiles(state.profileModalEntryId);
  renderProfileModal();
  qs('#profileModal')?.classList.remove('hidden');
  requestAnimationFrame(() => qsa('#profileModal .profile-value-editor').forEach(autoResizeTaskEditor));
}
function closeProfileModal() {
  state.profileModalEntryId = null;
  Object.keys(state.activeProfileSaveTimers || {}).forEach((key) => { clearTimeout(state.activeProfileSaveTimers[key]); delete state.activeProfileSaveTimers[key]; });
  qs('#profileModal')?.classList.add('hidden');
}
function profileTabButtonClass(type) { return `ghost-btn${state.profileModalTab === type ? ' active-tab' : ''}`; }
function setProfileTab(type) { state.profileModalTab = type === 'company' ? 'company' : 'person'; renderProfileModal(); requestAnimationFrame(() => qsa('#profileModal .profile-value-editor').forEach(autoResizeTaskEditor)); }
async function ensureEntryProfiles(entryId) {
  const existing = state.profilesCache.filter((p) => Number(p.entry_id) === Number(entryId));
  if (existing.length >= 2) return existing;
  const items = normalizeProfiles(await api(`/api/project/entry/${entryId}/profiles`));
  items.forEach(replaceProfileInCache);
  return items;
}
async function writeTextToClipboard(text) {
  const value = String(text || '');
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = value;
  ta.setAttribute('readonly', 'readonly');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  ta.style.pointerEvents = 'none';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  if (!ok) throw new Error('Clipboard unavailable');
}
async function copyProfileTab() {
  if (!state.profileModalEntryId) return;
  await ensureEntryProfiles(state.profileModalEntryId);
  const profile = profileForEntry(state.profileModalEntryId, state.profileModalTab);
  const text = profileCopyText(profile);
  if (!text.trim()) return;
  await writeTextToClipboard(text);
  pushStatus(t('profileCopied'));
}
async function saveProfileField(entryId, type, fieldKey, label, value, isCustom = false, position = 0) {
  const profile = await api(`/api/project/profile/${entryId}/${type}/fields`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ field_key: fieldKey, label, value, is_custom:isCustom, position }) });
  replaceProfileInCache(profile);
  refreshProfileIndicators();
}
function queueProfileFieldSave(entryId, type, fieldKey, label, value, isCustom, position) {
  const key = `${entryId}:${type}:${fieldKey}`;
  clearTimeout(state.activeProfileSaveTimers[key]);
  state.activeProfileSaveTimers[key] = setTimeout(() => {
    delete state.activeProfileSaveTimers[key];
    state.profileSaveChain = state.profileSaveChain
      .catch(() => {})
      .then(() => saveProfileField(entryId, type, fieldKey, label, value, isCustom, position))
      .catch((e) => pushStatus(e.message, 'error'));
  }, 700);
}
async function showPromptDialog(title, initialValue = '') {
  return new Promise((resolve) => {
    const modal = qs('#promptModal');
    const titleEl = qs('#promptModalTitle');
    const input = qs('#promptModalInput');
    const okBtn = qs('#promptModalOkBtn');
    const cancelBtn = qs('#promptModalCancelBtn');
    if (!modal || !input || !okBtn || !cancelBtn) {
      resolve(window.prompt(title || '', initialValue || '') || '');
      return;
    }
    if (titleEl) titleEl.textContent = title || '';
    input.value = initialValue || '';
    okBtn.textContent = t('save');
    cancelBtn.textContent = t('confirmNo');
    const cleanup = (result) => {
      modal.classList.add('hidden');
      okBtn.removeEventListener('click', onOk);
      cancelBtn.removeEventListener('click', onCancel);
      modal.removeEventListener('click', onBackdrop);
      document.removeEventListener('keydown', onKey);
      resolve(result);
    };
    const onOk = () => cleanup(input.value || '');
    const onCancel = () => cleanup(null);
    const onBackdrop = (e) => { if (e.target === modal) cleanup(null); };
    const onKey = (e) => {
      if (e.key === 'Escape') cleanup(null);
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); cleanup(input.value || ''); }
    };
    okBtn.addEventListener('click', onOk);
    cancelBtn.addEventListener('click', onCancel);
    modal.addEventListener('click', onBackdrop);
    document.addEventListener('keydown', onKey);
    modal.classList.remove('hidden');
    requestAnimationFrame(() => { input.focus(); input.select(); });
  });
}
async function addProfileCustomField() {
  if (!state.profileModalEntryId) return;
  const label = await showPromptDialog(t('profilePromptLabel'), '');
  if (!label || !label.trim()) return;
  await api(`/api/project/profile/${state.profileModalEntryId}/${state.profileModalTab}/custom`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ label: label.trim() }) });
  await loadProfilesCache();
  renderProfileModal();
  pushStatus(t('profileFieldAdded'));
}
async function renameProfileField(fieldId, currentLabel) {
  const label = await showPromptDialog(t('profilePromptLabel'), currentLabel || '');
  if (!label || !label.trim()) return;
  await api(`/api/project/profile-field/${fieldId}/rename`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ label: label.trim() }) });
  await loadProfilesCache();
  renderProfileModal();
  if (state.currentMode === 'profiles') renderProfilesBoard();
  pushStatus(t('profileLabelSaved'));
}
async function deleteProfileField(fieldId) {
  await api(`/api/project/profile-field/${fieldId}/delete`, { method:'POST' });
  await loadProfilesCache();
  renderProfileModal();
  if (state.currentMode === 'profiles') renderProfilesBoard();
  pushStatus(t('profileFieldDeleted'));
}
function renderProfileModal() {
  const body = qs('#profileModalBody');
  const title = qs('#profileModalTitle');
  const tabs = qs('#profileModalTabs');
  if (!body || !state.profileModalEntryId) return;
  title.textContent = `${t('profileTitle')} #${entryDisplayNumber(state.profileModalEntryId)}`;
  tabs.innerHTML = `<button class="${profileTabButtonClass('person')}" type="button" onclick="setProfileTab('person')">${escapeHtml(t('profileTabPerson'))}</button><button class="${profileTabButtonClass('company')}" type="button" onclick="setProfileTab('company')">${escapeHtml(t('profileTabCompany'))}</button>`;
  const profile = profileForEntry(state.profileModalEntryId, state.profileModalTab) || { type: state.profileModalTab, fields: [], id:0 };
  const rows = orderedProfileFields(profile);
  body.innerHTML = `
    <table class="profile-table"><thead><tr><th class="profile-col-name">${escapeHtml(t('profileFieldName'))}</th><th class="profile-col-value">${escapeHtml(t('profileFieldValue'))}</th></tr></thead><tbody>
      ${rows.map((field) => `<tr class="profile-row ${field.is_custom ? 'profile-row-custom' : ''}"><td class="profile-label-cell"><div class="profile-label-wrap"><span>${escapeHtml(field.label)}</span>${field.is_custom ? `<span class="profile-label-actions"><button class="icon-btn" type="button" title="${escapeAttr(t('profileRenameField'))}" onclick="renameProfileField(${field.id}, '${escapeAttr(field.label)}')">✎</button></span>` : ''}</div></td><td class="profile-value-cell"><div class="profile-value-wrap"><textarea class="profile-value-editor" rows="1" placeholder="" oninput="autoResizeTaskEditor(this); queueProfileFieldSave(${state.profileModalEntryId}, '${escapeAttr(state.profileModalTab)}', '${escapeAttr(field.field_key)}', '${escapeAttr(field.label)}', this.value, ${field.is_custom ? 'true' : 'false'}, ${field.position})">${escapeHtml(field.value || '')}</textarea>${field.is_custom ? `<button class="icon-btn danger profile-delete-btn" type="button" title="${escapeAttr(t('profileDeleteField'))}" onclick="deleteProfileField(${field.id})">🗑</button>` : ''}</div></td></tr>`).join('')}
    </tbody></table>
    <div class="composer-actions profile-actions-row"><button class="ghost-btn" type="button" onclick="addProfileCustomField()">${escapeHtml(t('profileAddField'))}</button></div>`;
}

function relationIndicatorHtml(entryId) {
  const targets = visibleRelationTargetIdsForEntry(entryId);
  if (!targets.length) return '';
  return `<div class="relation-chip-grid">${targets.map((targetId) => `<button class="relation-chip-btn" type="button" title="${escapeAttr(t('relationJumpToEntry', { number: entryDisplayNumber(targetId) }))}" onclick="jumpToEntry(${targetId}); return false;">${entryDisplayNumber(targetId)}</button>`).join('')}</div>`;
}

function refreshRelationIndicators() {
  qsa('tr[data-entry-id]').forEach((row) => {
    const entryId = Number(row.dataset.entryId || 0);
    if (!entryId) return;
    const host = row.querySelector('.entry-relations-indicators');
    if (host) host.innerHTML = relationIndicatorHtml(entryId);
  });
}

function relationModalEntries() {
  const activeTagId = Number(state.relationModalTagFilter || 0);
  return asArray(state.entryCache).filter((entry) => {
    if (state.relationModalFavoriteFilter && !entry.is_favorite) return false;
    if (activeTagId > 0) {
      const tagIds = new Set(asTagArray(entry.tags).map((tag) => Number(tag.id)).filter((id) => Number.isFinite(id) && id > 0));
      if (!tagIds.has(activeTagId)) return false;
    }
    return true;
  });
}

function relationEntryTagsHtml(entry) {
  const tags = asTagArray(entry?.tags);
  if (!tags.length) return `<span class="notes-preview">${escapeHtml(t('dash'))}</span>`;
  return `<div class="relation-tags-stack">${tags.map((tag) => tagChipHtml(tag, true)).join('')}</div>`;
}

function firstEntryTag(entry) {
  return asTagArray(entry?.tags)[0] || null;
}

function entryPrimaryFile(entry) {
  return asArray(entry?.files)[0] || null;
}

function renderRelationsFilterButtons() {
  const box = qs('#relationsFilters');
  if (!box) return;
  box.innerHTML = '';
  const resetBtn = document.createElement('button');
  resetBtn.className = `tag-filter-btn ${(state.relationModalTagFilter || state.relationModalFavoriteFilter) ? '' : 'active'}`;
  resetBtn.textContent = t('reset');
  resetBtn.onclick = () => {
    state.relationModalTagFilter = null;
    state.relationModalFavoriteFilter = false;
    renderRelationsModal();
  };
  box.appendChild(resetBtn);
  const favBtn = document.createElement('button');
  favBtn.className = `tag-filter-btn favorite-filter-btn ${state.relationModalFavoriteFilter ? 'active' : ''}`;
  favBtn.innerHTML = `${iconSvg('bookmark','btn-inline-icon bookmark-icon')}<span>${escapeHtml(t('favoriteFilterLabel'))}</span>`;
  favBtn.title = t('favoriteFilterTitle');
  favBtn.onclick = () => {
    state.relationModalFavoriteFilter = !state.relationModalFavoriteFilter;
    state.relationModalTagFilter = null;
    renderRelationsModal();
  };
  box.appendChild(favBtn);
  asTagArray(state.tags).forEach((tag) => {
    const btn = document.createElement('button');
    btn.className = `tag-filter-btn ${state.relationModalTagFilter === tag.id ? 'active' : ''}`;
    if (tag.color) btn.style.setProperty('--tag-color', tag.color);
    btn.title = tag.name || '';
    btn.innerHTML = `${tagIconGlyph(tag.icon) ? `<span class="tag-filter-icon">${tagIconHtml(tag.icon, 'tag-svg-icon')}</span>` : ''}<span>${escapeHtml(shortTagName(tag.name))}</span>`;
    btn.onclick = () => {
      state.relationModalTagFilter = tag.id;
      state.relationModalFavoriteFilter = false;
      renderRelationsModal();
    };
    box.appendChild(btn);
  });
}

function renderRelationsModal() {
  const body = qs('#relationsModalBody');
  if (!body || !state.relationsModalEntryId) return;
  const headers = qsa('#relationsModal thead th');
  if (headers[1]) headers[1].textContent = '#';
  if (headers[2]) headers[2].textContent = t('relationColTag');
  if (headers[3]) headers[3].textContent = t('relationColText');
  if (headers[4]) headers[4].textContent = t('relationColFile');
  renderRelationsFilterButtons();
  const currentId = Number(state.relationsModalEntryId);
  const selectedIds = new Set(relationTargetIdsForEntry(currentId).map(Number));
  const entries = relationModalEntries();
  const rows = entries.map((entry) => {
    const id = Number(entry.id);
    const isSelf = id === currentId;
    const tag = firstEntryTag(entry);
    const file = entryPrimaryFile(entry);
    const preview = shortText(String(entry.text || '').trim(), 40) || t('dash');
    const fileName = file ? shortText(String(file.original_name || '').trim(), 40) : t('relationNoFile');
    const rowCls = [entry.is_favorite ? 'favorite-entry-row' : '', isSelf ? 'relation-self-row' : ''].filter(Boolean).join(' ');
    return `<tr class="relation-row ${rowCls}" data-entry-id="${id}">
      <td class="relation-cell-check"><input type="checkbox" ${selectedIds.has(id) ? 'checked' : ''} ${isSelf ? 'disabled' : ''} onchange="toggleEntryRelation(${currentId}, ${id}, this.checked)"></td>
      <td class="relation-cell-order">${entryDisplayNumber(id)}</td>
      <td class="relation-cell-tag">${relationEntryTagsHtml(entry)}</td>
      <td class="relation-cell-text" title="${escapeAttr(String(entry.text || '').trim() || t('dash'))}">${escapeHtml(preview || t('dash'))}</td>
      <td class="relation-cell-file" title="${escapeAttr(file ? file.original_name || '' : t('relationNoFile'))}">${escapeHtml(fileName || t('relationNoFile'))}</td>
    </tr>`;
  }).join('');
  body.innerHTML = rows || `<tr><td colspan="5"><div class="empty-state">${escapeHtml(t('noRelationsCandidates'))}</div></td></tr>`;
}

function taskOrderNumber(task, collection) {
  return asArray(collection).findIndex((item) => item.id === task.id) + 1;
}

function autoResizeTaskEditor(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = `${Math.max(el.scrollHeight, 38)}px`;
}

function taskActionButtons(task) {
  return `
    <div class="task-actions-wrap">
      <button class="task-icon-btn ${task.is_important ? 'active' : ''}" type="button" title="${escapeAttr(task.is_important ? t('taskNormalTitle') : t('taskImportantTitle'))}" onclick="toggleTaskImportant(${task.id}, ${task.is_important ? 'false' : 'true'})">!</button>
      <button class="task-icon-btn" type="button" title="${escapeAttr(t('taskDeleteTitle'))}" onclick="deleteTask(${task.id})">✕</button>
    </div>`;
}

function renderTaskRowsHtml(tasks, opts = {}) {
  const source = normalizeTasks(tasks).sort((a, b) => (a.position - b.position) || (a.id - b.id));
  if (!source.length) {
    return `<tr><td colspan="4"><div class="empty-state">${escapeHtml(t('noTasksYet'))}</div></td></tr>`;
  }
  return source.map((task, index) => `
    <tr class="task-row ${task.is_done ? 'is-done' : ''} ${task.is_important ? 'is-important' : ''}" data-task-id="${task.id}">
      <td class="task-cell-order">${index + 1}</td>
      <td class="task-cell-check"><input class="task-checkbox" type="checkbox" ${task.is_done ? 'checked' : ''} onchange="toggleTaskDone(${task.id}, this.checked)"></td>
      <td class="task-text-cell"><textarea class="task-text-editor" rows="1" placeholder="${escapeAttr(t('taskPlaceholder'))}" onfocus="handleTaskTextFocus(this, ${task.id})" oninput="handleTaskTextInput(this, ${task.id})" onblur="flushTaskSave(${task.id})"></textarea></td>
      <td class="task-cell-actions">${taskActionButtons(task)}</td>
    </tr>`).join('');
}

function renderTasksModal() {
  const body = qs('#tasksModalBody');
  if (!body) return;
  const tasks = tasksForEntryId(state.tasksModalEntryId).sort((a, b) => (a.position - b.position) || (a.id - b.id));
  body.innerHTML = renderTaskRowsHtml(tasks);
  qsa('#tasksModal .task-row').forEach((row, index) => {
    const editor = row.querySelector('.task-text-editor');
    if (!editor) return;
    editor.value = tasks[index]?.text || '';
    autoResizeTaskEditor(editor);
  });
  const deleteBtn = qs('#deleteAllTasksBtn');
  if (deleteBtn) deleteBtn.disabled = tasks.length === 0;
}

function entryDisplayNumber(entryId) {
  const list = asArray(state.entryCache);
  const idx = list.findIndex((entry) => Number(entry.id) === Number(entryId));
  return idx >= 0 ? list.length - idx : Number(entryId);
}


function graphVisibleEntries() {
  return asArray(state.entryCache);
}

function graphVisibleRelations() {
  const visible = new Set(graphVisibleEntries().map((entry) => Number(entry.id)));
  return state.relationsCache.filter((rel) => visible.has(Number(rel.source_entry_id)) && visible.has(Number(rel.target_entry_id)));
}

function graphNodesData() {
  const entries = graphVisibleEntries();
  const byId = new Map(entries.map((entry) => [Number(entry.id), entry]));
  const rels = graphVisibleRelations();
  const ids = new Set();
  rels.forEach((rel) => { ids.add(Number(rel.source_entry_id)); ids.add(Number(rel.target_entry_id)); });
  return Array.from(ids).map((id) => byId.get(id)).filter(Boolean);
}

function graphNodeColorStyle(entry) {
  if (!entry || entry.is_favorite) return '';
  const colorTag = pickEntryColorTag(entry);
  if (!colorTag || !colorTag.color) return '';
  const rgb = hexToRgb(colorTag.color);
  if (!rgb) return `border-color:${escapeAttr(colorTag.color)};background:#171b20;`;
  const top = mixRgb(rgb, { r: 26, g: 29, b: 36 }, 0.36);
  const bottom = mixRgb(rgb, { r: 18, g: 22, b: 27 }, 0.22);
  return `border-color:${escapeAttr(colorTag.color)};background:linear-gradient(180deg, rgb(${top.r}, ${top.g}, ${top.b}), rgb(${bottom.r}, ${bottom.g}, ${bottom.b}));`;
}

function hexToRgb(hex) {
  const value = String(hex || '').trim();
  const match = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!match) return null;
  let raw = match[1];
  if (raw.length === 3) raw = raw.split('').map((ch) => ch + ch).join('');
  const int = parseInt(raw, 16);
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
}

function mixRgb(base, dark, weight = 0.3) {
  const w = Math.max(0, Math.min(1, Number(weight) || 0));
  return {
    r: Math.round(base.r * w + dark.r * (1 - w)),
    g: Math.round(base.g * w + dark.g * (1 - w)),
    b: Math.round(base.b * w + dark.b * (1 - w)),
  };
}

function autoLayoutGraphNodes(entries, rels) {
  const nodeWidth = 170;
  const nodeHeight = 78;
  const startX = 70;
  const startY = 70;
  const layerGap = 220;
  const rowGap = 150;
  const componentGapX = 180;
  const componentGapY = 190;
  const canvasWidth = 1320;
  const idSet = new Set(entries.map((entry) => Number(entry.id)));
  const undirected = new Map();
  const outgoing = new Map();
  const incoming = new Map();
  entries.forEach((entry) => {
    const id = Number(entry.id);
    undirected.set(id, new Set());
    outgoing.set(id, new Set());
    incoming.set(id, new Set());
  });
  rels.forEach((rel) => {
    const source = Number(rel.source_entry_id);
    const target = Number(rel.target_entry_id);
    if (!idSet.has(source) || !idSet.has(target)) return;
    undirected.get(source).add(target);
    undirected.get(target).add(source);
    outgoing.get(source).add(target);
    incoming.get(target).add(source);
  });

  const visited = new Set();
  const components = [];
  entries.slice().sort((a, b) => entryDisplayNumber(a.id) - entryDisplayNumber(b.id)).forEach((entry) => {
    const id = Number(entry.id);
    if (visited.has(id)) return;
    const queue = [id];
    visited.add(id);
    const component = [];
    while (queue.length) {
      const cur = queue.shift();
      component.push(cur);
      Array.from(undirected.get(cur) || []).sort((a, b) => entryDisplayNumber(a) - entryDisplayNumber(b)).forEach((next) => {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      });
    }
    components.push(component);
  });

  const positions = {};
  let cursorX = startX;
  let cursorY = startY;
  let shelfHeight = 0;

  components.forEach((component) => {
    const compSet = new Set(component);
    const compEntries = component.slice().sort((a, b) => entryDisplayNumber(a) - entryDisplayNumber(b));
    const indegree = new Map(compEntries.map((id) => [id, 0]));
    compEntries.forEach((id) => {
      Array.from(outgoing.get(id) || []).forEach((target) => {
        if (compSet.has(target)) indegree.set(target, (indegree.get(target) || 0) + 1);
      });
    });
    let roots = compEntries.filter((id) => (indegree.get(id) || 0) === 0);
    if (!roots.length) roots = [compEntries[0]];
    roots.sort((a, b) => entryDisplayNumber(a) - entryDisplayNumber(b));

    const levels = new Map();
    const bfs = roots.slice();
    const enqueued = new Set(roots);
    roots.forEach((id) => levels.set(id, 0));
    while (bfs.length) {
      const cur = bfs.shift();
      const baseLevel = levels.get(cur) || 0;
      Array.from(outgoing.get(cur) || []).sort((a, b) => entryDisplayNumber(a) - entryDisplayNumber(b)).forEach((next) => {
        if (!compSet.has(next) || levels.has(next)) return;
        levels.set(next, baseLevel + 1);
        if (!enqueued.has(next)) {
          enqueued.add(next);
          bfs.push(next);
        }
      });
    }
    const fallbackLevel = Math.max(0, ...Array.from(levels.values()));
    compEntries.forEach((id) => {
      if (!levels.has(id)) levels.set(id, fallbackLevel + 1);
    });

    const columns = new Map();
    compEntries.forEach((id) => {
      const level = levels.get(id) || 0;
      if (!columns.has(level)) columns.set(level, []);
      columns.get(level).push(id);
    });
    Array.from(columns.values()).forEach((ids) => ids.sort((a, b) => entryDisplayNumber(a) - entryDisplayNumber(b)));
    const levelKeys = Array.from(columns.keys()).sort((a, b) => a - b);
    const componentWidth = Math.max(1, levelKeys.length) * layerGap - (levelKeys.length ? (layerGap - nodeWidth) : 0);
    const maxRows = Math.max(...levelKeys.map((key) => (columns.get(key) || []).length), 1);
    const componentHeight = maxRows * rowGap - (maxRows > 0 ? (rowGap - nodeHeight) : 0);

    if (cursorX + componentWidth > canvasWidth) {
      cursorX = startX;
      cursorY += shelfHeight + componentGapY;
      shelfHeight = 0;
    }

    levelKeys.forEach((level, colIndex) => {
      const ids = columns.get(level) || [];
      const colHeight = ids.length * rowGap - (ids.length > 0 ? (rowGap - nodeHeight) : 0);
      const topOffset = cursorY + Math.max(0, (componentHeight - colHeight) / 2);
      ids.forEach((id, rowIndex) => {
        positions[id] = {
          x: cursorX + colIndex * layerGap,
          y: topOffset + rowIndex * rowGap,
        };
      });
    });

    cursorX += componentWidth + componentGapX;
    shelfHeight = Math.max(shelfHeight, componentHeight);
  });
  return positions;
}

function rectsOverlap(a, b, gap = 18) {
  return !(
    a.x + a.w + gap <= b.x ||
    b.x + b.w + gap <= a.x ||
    a.y + a.h + gap <= b.y ||
    b.y + b.h + gap <= a.y
  );
}

function findFreeGraphPosition(preferred, occupied, nodeWidth = 170, nodeHeight = 78) {
  const startX = Math.max(24, Number(preferred?.x) || 24);
  const startY = Math.max(24, Number(preferred?.y) || 24);
  const bounds = { minX: 24, minY: 24, maxX: 1220, maxY: 5000 };
  const stepX = 34;
  const stepY = 28;
  const fits = (x, y) => {
    const rect = { x, y, w: nodeWidth, h: nodeHeight };
    return !occupied.some((item) => rectsOverlap(rect, item));
  };
  if (fits(startX, startY)) return { x: startX, y: startY };
  for (let radius = 1; radius <= 140; radius += 1) {
    for (let dx = -radius; dx <= radius; dx += 1) {
      const candidates = [
        { x: startX + dx * stepX, y: startY - radius * stepY },
        { x: startX + dx * stepX, y: startY + radius * stepY },
      ];
      for (const point of candidates) {
        const x = Math.max(bounds.minX, Math.min(bounds.maxX, point.x));
        const y = Math.max(bounds.minY, Math.min(bounds.maxY, point.y));
        if (fits(x, y)) return { x, y };
      }
    }
    for (let dy = -radius + 1; dy <= radius - 1; dy += 1) {
      const candidates = [
        { x: startX - radius * stepX, y: startY + dy * stepY },
        { x: startX + radius * stepX, y: startY + dy * stepY },
      ];
      for (const point of candidates) {
        const x = Math.max(bounds.minX, Math.min(bounds.maxX, point.x));
        const y = Math.max(bounds.minY, Math.min(bounds.maxY, point.y));
        if (fits(x, y)) return { x, y };
      }
    }
  }
  return { x: startX, y: startY };
}

function buildGraphViewModel() {
  const nodes = graphNodesData();
  const rels = graphVisibleRelations();
  const auto = autoLayoutGraphNodes(nodes, rels);
  const positions = {};
  const occupied = [];
  const anchored = [];
  const floating = [];

  nodes.forEach((entry) => {
    const meta = graphMetaForEntry(entry.id);
    const transientPos = state.graphPositions && state.graphPositions[entry.id];
    const savedPos = transientPos
      ? { x: Number(transientPos.x), y: Number(transientPos.y) }
      : (meta && (meta.pos_x || meta.pos_y) ? { x: Number(meta.pos_x), y: Number(meta.pos_y) } : null);
    if (savedPos) anchored.push({ entry, pos: savedPos });
    else floating.push(entry);
  });

  anchored.forEach(({ entry, pos }) => {
    positions[entry.id] = pos;
    occupied.push({ x: pos.x, y: pos.y, w: 170, h: 78 });
  });

  floating.forEach((entry) => {
    const preferred = auto[entry.id] || { x: 80, y: 80 };
    const pos = findFreeGraphPosition(preferred, occupied, 170, 78);
    positions[entry.id] = pos;
    occupied.push({ x: pos.x, y: pos.y, w: 170, h: 78 });
  });

  const edges = [];
  const seen = new Set();
  rels.forEach((rel) => {
    const a = Number(rel.source_entry_id), b = Number(rel.target_entry_id);
    const key = a < b ? `${a}:${b}` : `${b}:${a}`;
    if (seen.has(key)) return;
    const back = rels.some((item) => Number(item.source_entry_id) === b && Number(item.target_entry_id) === a);
    seen.add(key);
    edges.push({ source:a, target:b, bidirectional: back });
  });
  return { nodes, edges, positions };
}

function graphNodeTitle(entry) {
  const meta = graphMetaForEntry(entry.id);
  return String(meta?.title || '').trim();
}

function relationArrowMarker(id, reverse=false, color='rgba(230,231,235,.8)') {
  return `<marker id="${id}" markerWidth="12" markerHeight="12" refX="10" refY="3" orient="auto${reverse ? '-start-reverse' : ''}" markerUnits="userSpaceOnUse"><path d="M0,0 L0,6 L10,3 z" fill="${color}"/></marker>`;
}

function graphEdgePoints(from, to, nodeWidth = 170, nodeHeight = 78) {
  const rect1 = { left: from.x, top: from.y, right: from.x + nodeWidth, bottom: from.y + nodeHeight };
  const rect2 = { left: to.x, top: to.y, right: to.x + nodeWidth, bottom: to.y + nodeHeight };
  const c1x = (rect1.left + rect1.right) / 2;
  const c1y = (rect1.top + rect1.bottom) / 2;
  const c2x = (rect2.left + rect2.right) / 2;
  const c2y = (rect2.top + rect2.bottom) / 2;
  const dx = c2x - c1x;
  const dy = c2y - c1y;
  if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
    return { x1: c1x, y1: c1y, x2: c2x, y2: c2y };
  }
  const hitRect = (rect, cx, cy, tx, ty, inset = 0) => {
    const left = rect.left + inset, right = rect.right - inset, top = rect.top + inset, bottom = rect.bottom - inset;
    const vx = tx - cx, vy = ty - cy;
    const points = [];
    if (Math.abs(vx) > 0.0001) {
      const tLeft = (left - cx) / vx;
      const yLeft = cy + vy * tLeft;
      if (tLeft > 0 && yLeft >= top && yLeft <= bottom) points.push({ t: tLeft, x: left, y: yLeft });
      const tRight = (right - cx) / vx;
      const yRight = cy + vy * tRight;
      if (tRight > 0 && yRight >= top && yRight <= bottom) points.push({ t: tRight, x: right, y: yRight });
    }
    if (Math.abs(vy) > 0.0001) {
      const tTop = (top - cy) / vy;
      const xTop = cx + vx * tTop;
      if (tTop > 0 && xTop >= left && xTop <= right) points.push({ t: tTop, x: xTop, y: top });
      const tBottom = (bottom - cy) / vy;
      const xBottom = cx + vx * tBottom;
      if (tBottom > 0 && xBottom >= left && xBottom <= right) points.push({ t: tBottom, x: xBottom, y: bottom });
    }
    if (!points.length) return { x: tx, y: ty };
    points.sort((a, b) => a.t - b.t);
    return { x: points[0].x, y: points[0].y };
  };
  const start = hitRect(rect1, c1x, c1y, c2x, c2y, 0);
  const end = hitRect(rect2, c2x, c2y, c1x, c1y, 0);
  return { x1: start.x, y1: start.y, x2: end.x, y2: end.y };
}

function graphSvgEdges(view) {
  const selectedId = Number(state.selectedGraphEntryId || 0);
  const defs = `<defs>${relationArrowMarker('graph-arrow-end')}${relationArrowMarker('graph-arrow-both', true)}${relationArrowMarker('graph-arrow-end-active', false, 'rgba(0,230,184,.95)')}${relationArrowMarker('graph-arrow-both-active', true, 'rgba(0,230,184,.95)')}</defs>`;
  const lines = view.edges.map((edge) => {
    const from = view.positions[edge.source]; const to = view.positions[edge.target];
    if (!from || !to) return '';
    const pts = graphEdgePoints(from, to);
    const active = selectedId && (Number(edge.source) === selectedId || Number(edge.target) === selectedId);
    const stroke = active ? 'rgba(0,230,184,.78)' : 'rgba(230,231,235,.5)';
    const markerEnd = edge.bidirectional ? `url(#${active ? 'graph-arrow-both-active' : 'graph-arrow-both'})` : `url(#${active ? 'graph-arrow-end-active' : 'graph-arrow-end'})`;
    const markerStart = edge.bidirectional ? `url(#${active ? 'graph-arrow-both-active' : 'graph-arrow-both'})` : '';
    const glow = active ? `filter="drop-shadow(0 0 4px rgba(0,230,184,.45)) drop-shadow(0 0 10px rgba(0,230,184,.18))"` : '';
    return `<line x1="${pts.x1}" y1="${pts.y1}" x2="${pts.x2}" y2="${pts.y2}" stroke="${stroke}" stroke-width="1.6" ${markerEnd ? `marker-end="${markerEnd}"` : ''} ${markerStart ? `marker-start="${markerStart}"` : ''} ${glow}></line>`;
  }).join('');
  return defs + lines;
}

function graphNodeHtml(entry, pos) {
  const title = graphNodeTitle(entry);
  const text = makePreviewText(entry.text, 68).text || t('dash');
  const colorStyle = graphNodeColorStyle(entry);
  const z = Number(state.selectedGraphEntryId)===Number(entry.id) ? 6 : 1;
  const style = `left:${pos.x}px;top:${pos.y}px;z-index:${z};${colorStyle}`;
  return `<button type="button" class="graph-node ${entry.is_favorite ? 'favorite' : ''} ${entry.files?.length ? 'has-file' : ''} ${Number(state.selectedGraphEntryId)===Number(entry.id) ? 'selected' : ''}" data-entry-id="${entry.id}" style="${style}" onclick="selectGraphEntry(${entry.id})">
      <div class="graph-node-head"><span class="graph-node-number">${entryDisplayNumber(entry.id)}</span>${title ? `<span class="graph-node-title-inline">${escapeHtml(title)}</span>` : ''}</div>
      <div class="graph-node-text">${escapeHtml(text)}</div>
    </button>`;
}

function renderGraphSidebar() {
  const host = qs('#graphSidePanel');
  if (!host) return;
  const entry = asArray(state.entryCache).find((item) => Number(item.id) === Number(state.selectedGraphEntryId));
  if (!entry) {
    host.innerHTML = `<div class="graph-side-empty">${escapeHtml(t('graphSidebarEmpty'))}</div>`;
    return;
  }
  const meta = graphMetaForEntry(entry.id) || { title:'', pos_x:0, pos_y:0 };
  const dateParts = formatDateParts(entry.created_at);
  const textPreview = makePreviewText(entry.text, 420);
  const textAttr = escapeAttr(encodeURIComponent(entry.text || ''));
  const links = entry.links?.length ? `<div class="graph-side-section graph-side-links"><strong>${escapeHtml(t('graphLinks'))}</strong>${entry.links.map((link) => `<div class="link-pill graph-side-link-pill"><a class="graph-side-link" href="${escapeAttr(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.url)}</a></div>`).join('')}</div>` : '';
  const files = entry.files?.length ? `<div class="graph-side-section"><strong>${escapeHtml(t('graphFiles'))}</strong><div class="graph-side-files">${entry.files.map((file) => `<div class="attachment-card">${imagePreview(file)}<div class="attachment-name">${escapeHtml(file.original_name)}</div><div class="attachment-actions"><button class="icon-btn" type="button" onclick="openAttachmentLocation(${file.id})">${escapeHtml(t('open'))}</button><button class="icon-btn" type="button" onclick="showMetadata(${file.id})">${escapeHtml(t('metadataShort'))}</button></div></div>`).join('')}</div></div>` : '';
  host.innerHTML = `<div class="graph-side-card">
    <div class="graph-side-field">
      <label for="graphNodeTitleInput"><strong>${escapeHtml(t('graphNodeTitle'))}</strong></label>
      <div class="graph-title-row"><input id="graphNodeTitleInput" type="text" value="${escapeAttr(meta.title || '')}" placeholder="${escapeAttr(t('graphNodeTitlePlaceholder'))}"><button class="graph-save-btn" type="button" title="${escapeAttr(t('graphSaveTitle'))}" onclick="saveSelectedGraphMeta().catch((e)=>pushStatus(e.message,'error'))">${iconSvg('saveDisk', 'btn-inline-icon')}</button></div>
    </div>
    <div class="graph-side-actions graph-side-actions-grid">
      <button class="secondary-btn graph-mini-btn" type="button" onclick="openNotes(${entry.id}, '${escapeAttr(encodeURIComponent(entry.notes || ''))}')">${escapeHtml(t('graphOpenNote'))}</button>
      <button class="secondary-btn graph-mini-btn" type="button" onclick="openTasksModal(${entry.id})">${escapeHtml(t('graphOpenTasks'))}</button>
      <button class="secondary-btn graph-mini-btn" type="button" onclick="openEntryTagsModal(${entry.id})">${escapeHtml(t('graphOpenTags'))}</button>
      <button class="secondary-btn graph-mini-btn" type="button" onclick="openRelationsModal(${entry.id})">${escapeHtml(t('graphOpenRelations'))}</button>
      <button class="secondary-btn graph-mini-btn" type="button" onclick="openEditModal(${entry.id}, '${textAttr}')">${escapeHtml(t('graphEditEntry'))}</button>
      <button class="danger-btn graph-mini-btn" type="button" onclick="trashEntry(${entry.id}).catch((e)=>pushStatus(e.message,'error'))">${escapeHtml(t('graphDeleteEntry'))}</button>
    </div>
    <div class="graph-side-record">
      <h3 class="graph-side-title">${escapeHtml(t('graphNodeInfo'))}</h3>
      <div class="graph-side-meta">#${entryDisplayNumber(entry.id)} · ${escapeHtml(dateParts.date)} ${escapeHtml(dateParts.time)}</div>
      <div class="graph-side-section">${entry.text ? `<div class="text-cell-body graph-side-text">${escapeHtml(textPreview.text)}</div>${textPreview.truncated ? `<button class="notes-btn text-expand-btn" title="${escapeAttr(t('editTextTitle'))}" onclick="openEditModal(${entry.id}, '${textAttr}')"><span>${escapeHtml(t('expand'))}</span></button>` : ''}` : `<div class="notes-preview">${escapeHtml(t('dash'))}</div>`}</div>
      <div class="graph-side-section">${entry.notes ? (() => { const notePreview = makePreviewText(entry.notes, 220); return `<strong>${escapeHtml(t('note'))}</strong><div class="notes-preview graph-side-note">${escapeHtml(notePreview.text)}</div>`; })() : ''}</div>
      ${links}
      ${files}
    </div>
  </div>`;
}


function graphBoundsForScreenshot(view, padding = 40) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  view.nodes.forEach((entry) => {
    const pos = view.positions[entry.id];
    if (!pos) return;
    minX = Math.min(minX, pos.x);
    minY = Math.min(minY, pos.y);
    maxX = Math.max(maxX, pos.x + 170);
    maxY = Math.max(maxY, pos.y + 78);
  });
  view.edges.forEach((edge) => {
    const from = view.positions[edge.source];
    const to = view.positions[edge.target];
    if (!from || !to) return;
    const pts = graphEdgePoints(from, to);
    minX = Math.min(minX, pts.x1, pts.x2);
    minY = Math.min(minY, pts.y1, pts.y2);
    maxX = Math.max(maxX, pts.x1, pts.x2);
    maxY = Math.max(maxY, pts.y1, pts.y2);
  });
  if (!Number.isFinite(minX)) return { x:0, y:0, width:400, height:240 };
  return { x: Math.max(0, Math.floor(minX - padding)), y: Math.max(0, Math.floor(minY - padding)), width: Math.ceil(maxX - minX + padding * 2), height: Math.ceil(maxY - minY + padding * 2) };
}

function graphNodePaint(entry) {
  if (entry?.is_favorite) {
    return { border: 'rgba(255,120,120,.55)', top: 'rgba(160,40,40,1)', bottom: 'rgba(95,18,18,1)' };
  }
  const colorTag = pickEntryColorTag(entry);
  if (colorTag?.color) {
    const rgb = hexToRgb(colorTag.color);
    if (rgb) {
      const top = mixRgb(rgb, { r: 26, g: 29, b: 36 }, 0.36);
      const bottom = mixRgb(rgb, { r: 18, g: 22, b: 27 }, 0.22);
      return { border: colorTag.color, top: `rgb(${top.r}, ${top.g}, ${top.b})`, bottom: `rgb(${bottom.r}, ${bottom.g}, ${bottom.b})` };
    }
    return { border: colorTag.color, top: '#1a1d24', bottom: '#12161b' };
  }
  return { border: 'rgba(255,255,255,.1)', top: '#1a1d24', bottom: '#12161b' };
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawArrowhead(ctx, x, y, angle, color) {
  const size = 9;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-size, -size * 0.45);
  ctx.lineTo(-size, size * 0.45);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

async function saveGraphScreenshot() {
  const view = buildGraphViewModel();
  if (!view.nodes.length) return pushStatus(t('graphEmpty'), 'warn');
  const bounds = graphBoundsForScreenshot(view, 40);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, bounds.width);
  canvas.height = Math.max(1, bounds.height);
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#101317');
  grad.addColorStop(1, '#0d1014');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.translate(-bounds.x, -bounds.y);

  view.edges.forEach((edge) => {
    const from = view.positions[edge.source]; const to = view.positions[edge.target];
    if (!from || !to) return;
    const pts = graphEdgePoints(from, to);
    const stroke = 'rgba(230,231,235,.72)';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(pts.x1, pts.y1);
    ctx.lineTo(pts.x2, pts.y2);
    ctx.stroke();
    const angle = Math.atan2(pts.y2 - pts.y1, pts.x2 - pts.x1);
    drawArrowhead(ctx, pts.x2, pts.y2, angle, stroke);
    if (edge.bidirectional) drawArrowhead(ctx, pts.x1, pts.y1, angle + Math.PI, stroke);
  });

  view.nodes.forEach((entry) => {
    const pos = view.positions[entry.id];
    if (!pos) return;
    const paint = graphNodePaint(entry);
    const x = pos.x, y = pos.y, w = 170, h = 78;
    const nodeGrad = ctx.createLinearGradient(x, y, x, y + h);
    nodeGrad.addColorStop(0, paint.top);
    nodeGrad.addColorStop(1, paint.bottom);
    roundRectPath(ctx, x, y, w, h, 12);
    ctx.fillStyle = nodeGrad;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = paint.border;
    ctx.stroke();

    const title = graphNodeTitle(entry);
    const text = makePreviewText(entry.text, 68).text || t('dash');
    ctx.fillStyle = '#00e6b8';
    ctx.font = '800 18px Segoe UI, Arial, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(entryDisplayNumber(entry.id)), x + 12, y + 10);

    if (entry.files?.length) {
      ctx.fillStyle = '#00e6b8';
      ctx.font = '15px Segoe UI Emoji, Segoe UI Symbol, Arial, sans-serif';
      ctx.fillText('📎', x + w - 24, y + 8);
    }

    if (title) {
      ctx.fillStyle = '#cdd3da';
      ctx.font = '600 10.5px Segoe UI, Arial, sans-serif';
      const maxWidth = w - 62;
      const words = String(title).split(/\s+/);
      let line = '';
      const lines = [];
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width <= maxWidth || !line) line = test;
        else { lines.push(line); line = word; }
        if (lines.length === 2) break;
      }
      if (line && lines.length < 2) lines.push(line);
      if (words.length && lines.length === 2) {
        let last = lines[1];
        while (ctx.measureText(last + '…').width > maxWidth && last.length > 1) last = last.slice(0, -1);
        lines[1] = last + '…';
      }
      lines.forEach((ln, idx) => ctx.fillText(ln, x + 42, y + 10 + idx * 12));
    }

    ctx.fillStyle = '#cdd3da';
    ctx.font = '10.5px Segoe UI, Arial, sans-serif';
    const textLines = [];
    let current = '';
    for (const ch of String(text)) {
      const test = current + ch;
      if (ctx.measureText(test).width <= w - 24 || !current) current = test;
      else { textLines.push(current); current = ch; }
      if (textLines.length === 2) break;
    }
    if (current && textLines.length < 2) textLines.push(current);
    textLines.forEach((ln, idx) => ctx.fillText(ln, x + 12, y + 40 + idx * 14));
  });

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('screenshot_failed');
  const stamp = new Date();
  const fileName = `graph-screenshot-${stamp.getFullYear()}${String(stamp.getMonth()+1).padStart(2,'0')}${String(stamp.getDate()).padStart(2,'0')}-${String(stamp.getHours()).padStart(2,'0')}${String(stamp.getMinutes()).padStart(2,'0')}${String(stamp.getSeconds()).padStart(2,'0')}.png`;
  const form = new FormData();
  form.append('text', t('graphTitle'));
  form.append('files', new File([blob], fileName, { type: 'image/png' }));
  await api('/api/project/entries', { method: 'POST', body: form });
  pushStatus(t('graphScreenshotSaved'));
  await refreshEntryCacheSilently();
  if (state.currentMode === 'graph') renderGraphBoard();
  else await loadEntries();
}

async function resetGraphLayout() {
  const metas = state.graphMetaCache.slice();
  const visibleIds = new Set(graphNodesData().map((entry) => Number(entry.id)));
  state.graphPositions = {};
  state.graphZoom = 1;
  state.graphViewport = { left: 0, top: 0 };
  state.graphForceViewport = true;
  await Promise.all(metas.filter((meta) => visibleIds.has(Number(meta.entry_id))).map((meta) => api(`/api/project/entry/${meta.entry_id}/graph`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title: meta.title || '', pos_x: 0, pos_y: 0 }) }).then(updateGraphMetaCache).catch(() => null)));
  renderGraphBoard();
  pushStatus(t('graphResetDone'));
}

function toggleGraphExpanded(force = null) {
  state.graphExpanded = force == null ? !state.graphExpanded : !!force;
  renderGraphBoard();
}

function applyGraphZoom() {
  const stage = qs('#graphStage');
  const label = qs('#graphZoomValue');
  const slider = qs('#graphZoomRange');
  if (stage) stage.style.transform = `scale(${state.graphZoom})`;
  if (label) label.textContent = `${Math.round(state.graphZoom * 100)}%`;
  if (slider) {
    const min = Number(slider.min || 0.5);
    const max = Number(slider.max || 1.8);
    const pct = ((state.graphZoom - min) / Math.max(0.0001, (max - min))) * 100;
    slider.style.setProperty('--graph-zoom-pct', `${Math.max(0, Math.min(100, pct))}%`);
  }
}

function setGraphZoom(nextZoom, anchorClientX = null, anchorClientY = null) {
  const scroll = qs('#graphScroll');
  const stage = qs('#graphStage');
  const range = qs('#graphZoomRange');
  const prevZoom = Number(state.graphZoom || 1);
  const next = Math.max(0.5, Math.min(1.8, Number(nextZoom) || 1));
  if (!scroll || !stage) {
    state.graphZoom = next;
    if (range) range.value = String(next);
    applyGraphZoom();
    return;
  }
  const rect = scroll.getBoundingClientRect();
  const anchorX = anchorClientX == null ? rect.left + rect.width / 2 : anchorClientX;
  const anchorY = anchorClientY == null ? rect.top + rect.height / 2 : anchorClientY;
  const contentX = (scroll.scrollLeft + (anchorX - rect.left)) / prevZoom;
  const contentY = (scroll.scrollTop + (anchorY - rect.top)) / prevZoom;
  state.graphZoom = Number(next.toFixed(2));
  if (range) range.value = String(state.graphZoom);
  applyGraphZoom();
  scroll.scrollLeft = contentX * state.graphZoom - (anchorX - rect.left);
  scroll.scrollTop = contentY * state.graphZoom - (anchorY - rect.top);
  state.graphViewport = { left: scroll.scrollLeft, top: scroll.scrollTop };
}

function selectGraphEntry(entryId) {
  state.selectedGraphEntryId = Number(entryId);
  renderGraphBoard();
}

async function saveSelectedGraphMeta() {
  const entryId = Number(state.selectedGraphEntryId || 0);
  if (!entryId) return;
  const input = qs('#graphNodeTitleInput');
  const pos = state.graphPositions[entryId] || graphMetaForEntry(entryId) || { pos_x:0, pos_y:0 };
  const item = await api(`/api/project/entry/${entryId}/graph`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title: input?.value || '', pos_x: Number(pos.x ?? pos.pos_x ?? 0), pos_y: Number(pos.y ?? pos.pos_y ?? 0) }) });
  updateGraphMetaCache(item);
  pushStatus(t('graphUpdated', { id: entryId }));
  renderGraphBoard();
}

async function persistGraphNodePosition(entryId) {
  const meta = graphMetaForEntry(entryId) || { title:'' };
  const pos = state.graphPositions[entryId];
  if (!pos) return;
  const item = await api(`/api/project/entry/${entryId}/graph`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title: meta.title || '', pos_x: pos.x, pos_y: pos.y }) });
  updateGraphMetaCache(item);
}

function bindGraphInteractions() {
  const stage = qs('#graphStage');
  if (!stage) return;
  qsa('#graphStage .graph-node').forEach((nodeEl) => {
    nodeEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const entryId = Number(nodeEl.dataset.entryId || 0);
      state.graphDraggingEntryId = entryId;
      selectGraphEntry(entryId);
      const rect = stage.getBoundingClientRect();
      const start = state.graphPositions[entryId] || { x: Number(nodeEl.style.left.replace('px','')||0), y: Number(nodeEl.style.top.replace('px','')||0) };
      const offsetX = (e.clientX - rect.left) / state.graphZoom - start.x;
      const offsetY = (e.clientY - rect.top) / state.graphZoom - start.y;
      const onMove = (ev) => {
        const x = Math.max(18, ((ev.clientX - rect.left) / state.graphZoom) - offsetX);
        const y = Math.max(18, ((ev.clientY - rect.top) / state.graphZoom) - offsetY);
        state.graphPositions[entryId] = { x, y };
        renderGraphBoard();
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        state.graphDraggingEntryId = null;
        persistGraphNodePosition(entryId).catch((err) => pushStatus(err.message, 'error'));
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  });
  const slider = qs('#graphZoomRange');
  if (slider) {
    slider.oninput = (e) => setGraphZoom(e.target.value);
  }
  const scroll = qs('#graphScroll');
  if (scroll) {
    scroll.onscroll = () => {
      state.graphViewport = { left: scroll.scrollLeft, top: scroll.scrollTop };
    };
    scroll.onwheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      setGraphZoom(state.graphZoom + delta, e.clientX, e.clientY);
    };
    scroll.onpointerdown = (e) => {
      if (e.button !== 0) return;
      if (e.target.closest('.graph-node') || e.target.closest('.graph-side-panel') || e.target.closest('.graph-canvas-controls') || e.target.closest('.graph-toolbar-actions')) return;
      const startX = e.clientX;
      const startY = e.clientY;
      const startLeft = scroll.scrollLeft;
      const startTop = scroll.scrollTop;
      scroll.classList.add('graph-panning');
      const onMove = (ev) => {
        scroll.scrollLeft = startLeft - (ev.clientX - startX);
        scroll.scrollTop = startTop - (ev.clientY - startY);
        state.graphViewport = { left: scroll.scrollLeft, top: scroll.scrollTop };
      };
      const onUp = () => {
        scroll.classList.remove('graph-panning');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    };
  }
}


function applyGraphExpandedBounds() {
  const board = qs('#graphBoard');
  if (!board) return;
  if (!state.graphExpanded) {
    board.style.left = '';
    board.style.top = '';
    board.style.width = '';
    board.style.height = '';
    return;
  }
  const workspace = qs('#workspaceScreen');
  if (!workspace) return;
  const rect = workspace.getBoundingClientRect();
  const pad = 12;
  const left = Math.max(pad, Math.round(rect.left + pad));
  const top = Math.max(pad, Math.round(rect.top + pad));
  const maxWidth = Math.max(320, Math.floor(window.innerWidth - left - pad));
  const maxHeight = Math.max(320, Math.floor(window.innerHeight - top - pad));
  const width = Math.max(320, Math.min(Math.floor(rect.width - pad * 2), maxWidth));
  const height = maxHeight;
  board.style.left = `${left}px`;
  board.style.top = `${top}px`;
  board.style.width = `${width}px`;
  board.style.height = `${height}px`;
}

function renderGraphBoard() {
  const board = qs('#graphBoard');
  if (!board) return;
  if (state.currentMode !== 'graph') { board.classList.add('hidden'); return; }
  const prevScroll = qs('#graphScroll');
  const viewport = state.graphForceViewport
    ? { left: Number(state.graphViewport?.left || 0), top: Number(state.graphViewport?.top || 0) }
    : (prevScroll ? { left: prevScroll.scrollLeft, top: prevScroll.scrollTop } : { left: Number(state.graphViewport?.left || 0), top: Number(state.graphViewport?.top || 0) });
  board.classList.remove('hidden');
  const view = buildGraphViewModel();
  state.graphPositions = view.positions;
  if (!view.nodes.length) {
    board.innerHTML = `<div class="graph-empty">${escapeHtml(t('graphEmpty'))}</div>`;
    return;
  }
  if (!view.nodes.some((entry) => Number(entry.id) === Number(state.selectedGraphEntryId))) state.selectedGraphEntryId = Number(view.nodes[0].id);
  board.classList.toggle('graph-expanded', !!state.graphExpanded);
  applyGraphExpandedBounds();
  const toolbar = `<div class="graph-toolbar-actions"><button class="ghost-btn icon-only-btn" type="button" title="${escapeAttr(t('graphResetView'))}" onclick="resetGraphLayout().catch((e)=>pushStatus(e.message,'error'))">${iconSvg('reset','btn-inline-icon')}</button><button class="ghost-btn icon-only-btn" type="button" title="${escapeAttr(t('graphScreenshot'))}" onclick="saveGraphScreenshot().catch((e)=>pushStatus(e.message,'error'))">${iconSvg('camera','btn-inline-icon')}</button><button class="ghost-btn icon-only-btn" type="button" title="${escapeAttr(t(state.graphExpanded ? 'graphCollapse' : 'graphExpand'))}" onclick="toggleGraphExpanded()">${iconSvg(state.graphExpanded ? 'collapse' : 'expand','btn-inline-icon')}</button></div>`;
  board.innerHTML = `<div class="graph-board-layout ${state.graphExpanded ? 'graph-board-layout-expanded' : ''}">
    <div class="graph-canvas-panel ${state.graphExpanded ? 'graph-canvas-panel-expanded' : ''}">
      <div class="graph-canvas-header">
        <div class="graph-canvas-controls"><span>${escapeHtml(t('graphZoom'))}</span><input id="graphZoomRange" class="graph-zoom-range" type="range" min="0.5" max="1.8" step="0.05" value="${state.graphZoom}"><span id="graphZoomValue">${Math.round(state.graphZoom*100)}%</span></div>
        ${toolbar}
      </div>
      <div id="graphScroll" class="graph-scroll ${state.graphExpanded ? 'graph-scroll-expanded' : ''}">
        <div id="graphStage" class="graph-stage">
          <svg class="graph-edges" width="1400" height="1000" viewBox="0 0 1400 1000">${graphSvgEdges(view)}</svg>
          <div class="graph-node-layer">${view.nodes.map((entry) => graphNodeHtml(entry, view.positions[entry.id])).join('')}</div>
        </div>
      </div>
    </div>
    ${state.graphExpanded ? '' : '<aside id="graphSidePanel" class="graph-side-panel"></aside>'}
  </div>`;
  applyGraphZoom();
  renderGraphSidebar();
  bindGraphInteractions();
  const newScroll = qs('#graphScroll');
  if (newScroll) {
    newScroll.scrollLeft = Number(viewport.left || 0);
    newScroll.scrollTop = Number(viewport.top || 0);
    state.graphViewport = { left: newScroll.scrollLeft, top: newScroll.scrollTop };
  }
  state.graphForceViewport = false;
}

function renderTasksBoard() {
  const board = qs('#tasksBoard');
  if (!board) return;
  if (state.currentMode !== 'tasks') {
    board.classList.add('hidden');
    return;
  }
  board.classList.remove('hidden');
  const entries = asArray(state.entryCache);
  const grouped = entries.map((entry) => ({ entry, tasks: tasksForEntryId(entry.id).sort((a, b) => (a.position - b.position) || (a.id - b.id)) })).filter((item) => item.tasks.length);
  const left = grouped.length ? grouped.map(({ entry, tasks }) => `
      <div class="task-group-card">
        <a href="#" class="task-group-title" onclick="jumpToEntry(${entry.id}); return false;" title="${escapeAttr(t('taskJumpToEntry', { number: entryDisplayNumber(entry.id) }))}">${escapeHtml(t('tasksForEntryTitle', { number: entryDisplayNumber(entry.id) }))}</a>
        <div class="tasks-board-table-wrap">
          <table class="task-table">
            <thead>
              <tr>
                <th class="task-col-order">#</th>
                <th class="task-col-check"></th>
                <th class="task-col-text">${escapeHtml(t('taskColText'))}</th>
                <th class="task-col-actions"></th>
              </tr>
            </thead>
            <tbody>${renderTaskRowsHtml(tasks)}</tbody>
          </table>
        </div>
      </div>`).join('') : `<div class="tasks-board-empty">${escapeHtml(t('noTasksYet'))}</div>`;
  const projectTasks = projectTasksOnly().sort((a, b) => (a.position - b.position) || (a.id - b.id));
  const right = `
    <div class="tasks-board-column-header">
      <div class="tasks-board-title">${escapeHtml(t('projectTasks'))}</div>
      <div class="inline-actions">
        <button id="tasksBoardAddBtn" class="primary-btn task-add-inline-btn" type="button" onclick="addProjectTask().catch((e) => pushStatus(e.message, 'error'))">＋ ${escapeHtml(t('addProjectTask'))}</button>
        <button id="tasksBoardDeleteAllBtn" class="danger-btn" type="button" onclick="deleteAllProjectTasks().catch((e) => pushStatus(e.message, 'error'))">${escapeHtml(t('deleteAllTasks'))}</button>
      </div>
    </div>
    ${projectTasks.length ? `<div class="tasks-board-table-wrap"><table class="task-table"><thead><tr><th class="task-col-order">#</th><th class="task-col-check"></th><th class="task-col-text">${escapeHtml(t('taskColText'))}</th><th class="task-col-actions"></th></tr></thead><tbody>${renderTaskRowsHtml(projectTasks)}</tbody></table></div>` : `<div class="tasks-board-empty">${escapeHtml(t('noTasksYet'))}</div>`}`;
  board.innerHTML = `
    <div class="tasks-board-grid">
      <div class="tasks-board-column">
        <div class="tasks-board-column-header"><div class="tasks-board-title">${escapeHtml(t('tasksByEntries'))}</div></div>
        ${left}
      </div>
      <div class="tasks-board-column">${right}</div>
    </div>`;
  qsa('#tasksBoard .task-row').forEach((row) => {
    const taskId = Number(row.dataset.taskId || 0);
    const task = state.tasksCache.find((item) => item.id === taskId);
    const editor = row.querySelector('.task-text-editor');
    if (!editor) return;
    editor.value = task?.text || '';
    autoResizeTaskEditor(editor);
  });
  const deleteProjectBtn = qs('#tasksBoardDeleteAllBtn');
  if (deleteProjectBtn) deleteProjectBtn.disabled = projectTasks.length === 0;
}

async function openTasksModal(entryId) {
  state.tasksModalEntryId = Number(entryId);
  const tasks = await api(`/api/project/entry/${entryId}/tasks`);
  replaceTasksForEntry(entryId, tasks);
  qs('#tasksModal')?.classList.remove('hidden');
  renderTasksModal();
  requestAnimationFrame(() => qsa('#tasksModal .task-text-editor').forEach(autoResizeTaskEditor));
}

function closeTasksModal() {
  state.tasksModalEntryId = null;
  qs('#tasksModal')?.classList.add('hidden');
}

async function addTaskToEntry(entryId) {
  const task = await api(`/api/project/entry/${entryId}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: '' })
  });
  updateTaskInCache(task);
  renderTagFilters();
  refreshTaskButtonIndicators();
  if (state.currentMode === 'tasks') renderTasksBoard();
  if (state.tasksModalEntryId === Number(entryId)) renderTasksModal();
  pushStatus(t('taskCreated'));
}

async function addProjectTask() {
  const task = await api('/api/project/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: '' })
  });
  updateTaskInCache(task);
  renderTagFilters();
  refreshTaskButtonIndicators();
  renderTasksBoard();
  pushStatus(t('taskCreated'));
}

async function toggleAllEntryTasks() {
  if (!state.tasksModalEntryId) return;
  await api(`/api/project/entry/${state.tasksModalEntryId}/tasks-toggle-all`, { method: 'POST' });
  const tasks = await api(`/api/project/entry/${state.tasksModalEntryId}/tasks`);
  replaceTasksForEntry(state.tasksModalEntryId, tasks);
  renderTasksModal();
  renderTagFilters();
  refreshTaskButtonIndicators();
  if (state.currentMode === 'tasks') renderTasksBoard();
  pushStatus(t('taskAllDone'));
}

async function deleteAllEntryTasks() {
  if (!state.tasksModalEntryId) return;
  if (!tasksForEntryId(state.tasksModalEntryId).length) return;
  if (!(await showConfirmDialog(t('deleteAllTasksConfirm')))) return;
  await api(`/api/project/entry/${state.tasksModalEntryId}/tasks-delete-all`, { method: 'POST' });
  replaceTasksForEntry(state.tasksModalEntryId, []);
  renderTasksModal();
  renderTagFilters();
  refreshTaskButtonIndicators();
  if (state.currentMode === 'tasks') renderTasksBoard();
  pushStatus(t('tasksCleared'));
}

async function deleteAllProjectTasks() {
  if (!projectTasksOnly().length) return;
  if (!(await showConfirmDialog(t('deleteAllProjectTasksConfirm')))) return;
  await api('/api/project/tasks', { method: 'DELETE' });
  replaceProjectTasks([]);
  renderTagFilters();
  refreshTaskButtonIndicators();
  renderTasksBoard();
  pushStatus(t('projectTasksCleared'));
}

async function toggleTaskDone(taskId, done) {
  await api(`/api/project/task/${taskId}/done`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done: !!done })
  });
  const task = state.tasksCache.find((item) => item.id === Number(taskId));
  if (task) task.is_done = !!done;
  renderTagFilters();
  refreshTaskButtonIndicators();
  if (state.tasksModalEntryId) renderTasksModal();
  if (state.currentMode === 'tasks') renderTasksBoard();
}

async function toggleTaskImportant(taskId, important) {
  await api(`/api/project/task/${taskId}/important`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ important: !!important })
  });
  const task = state.tasksCache.find((item) => item.id === Number(taskId));
  if (task) task.is_important = !!important;
  renderTagFilters();
  refreshTaskButtonIndicators();
  if (state.tasksModalEntryId) renderTasksModal();
  if (state.currentMode === 'tasks') renderTasksBoard();
}

async function deleteTask(taskId) {
  await api(`/api/project/task/${taskId}/delete`, { method: 'POST' });
  removeTaskFromCache(taskId);
  renderTagFilters();
  refreshTaskButtonIndicators();
  if (state.tasksModalEntryId) renderTasksModal();
  if (state.currentMode === 'tasks') renderTasksBoard();
  pushStatus(t('taskDeleted'));
}

async function saveTaskTextNow(taskId, text) {
  const normalized = String(text || '');
  await api(`/api/project/task/${taskId}/text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: normalized })
  });
  const task = state.tasksCache.find((item) => item.id === Number(taskId));
  if (task) task.text = normalized;
}

function scheduleTaskSave(taskId, text) {
  const timer = state.activeTaskSaveTimers[taskId];
  if (timer) clearTimeout(timer);
  state.activeTaskSaveTimers[taskId] = setTimeout(async () => {
    try {
      await saveTaskTextNow(taskId, text);
    } catch (e) {
      pushStatus(e.message, 'error');
    } finally {
      delete state.activeTaskSaveTimers[taskId];
    }
  }, 350);
}

function flushTaskSave(taskId) {
  const timer = state.activeTaskSaveTimers[taskId];
  if (timer) {
    clearTimeout(timer);
    delete state.activeTaskSaveTimers[taskId];
  }
  const textarea = document.querySelector(`tr[data-task-id="${taskId}"] .task-text-editor`);
  if (!textarea) return;
  const text = textarea.value.trim();
  saveTaskTextNow(taskId, text).catch((e) => pushStatus(e.message, 'error'));
}

function handleTaskTextFocus(el, taskId) {
  const task = state.tasksCache.find((item) => item.id === Number(taskId));
  if (!task) return;
  if (!String(task.text || '').trim()) {
    el.value = '';
    autoResizeTaskEditor(el);
  }
}

function handleTaskTextInput(el, taskId) {
  autoResizeTaskEditor(el);
  const text = el.value.trim();
  const task = state.tasksCache.find((item) => item.id === Number(taskId));
  if (task) task.text = text;
  scheduleTaskSave(taskId, text);
}

async function loadGraphMode() {
  state.currentMode = 'graph';
  state.activeTagFilter = null;
  state.activeFavoriteFilter = false;
  await loadRelationsCache();
  await loadGraphMetaCache();
  renderTagFilters();
  updateBoardHeader();
  renderGraphBoard();
  renderEntries(state.entryCache, false);
}

async function loadTaskListMode() {
  state.currentMode = 'tasks';
  state.activeTagFilter = null;
  state.activeFavoriteFilter = false;
  await loadTasksCache();
  renderTagFilters();
  updateBoardHeader();
  renderTasksBoard();
  renderEntries(state.entryCache, false);
}

async function openRelationsModal(entryId) {
  state.relationsModalEntryId = Number(entryId);
  state.relationModalTagFilter = null;
  state.relationModalFavoriteFilter = false;
  const relations = await api(`/api/project/entry/${entryId}/relations`);
  replaceRelationsForEntry(entryId, relations);
  renderRelationsModal();
  qs('#relationsModal')?.classList.remove('hidden');
}

function closeRelationsModal() {
  state.relationsModalEntryId = null;
  state.relationModalTagFilter = null;
  state.relationModalFavoriteFilter = false;
  qs('#relationsModal')?.classList.add('hidden');
}

async function toggleEntryRelation(sourceEntryId, targetEntryId, checked) {
  const sourceId = Number(sourceEntryId);
  const current = new Set(relationTargetIdsForEntry(sourceId).map(Number));
  if (checked) current.add(Number(targetEntryId));
  else current.delete(Number(targetEntryId));
  const relations = await api(`/api/project/entry/${sourceId}/relations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_ids: Array.from(current).sort((a, b) => a - b) })
  });
  replaceRelationsForEntry(sourceId, relations);
  refreshRelationIndicators();
  renderRelationsModal();
  if (state.currentMode === 'graph') {
    renderGraphBoard();
    renderEntries(state.entryCache, false);
  }
  pushStatus(t('relationsUpdated', { id: sourceId }));
}

async function jumpToEntry(entryId) {
  state.pendingScrollEntryId = Number(entryId);
  state.showTrash = false;
  state.currentMode = 'entries';
  state.activeTagFilter = null;
  state.activeFavoriteFilter = false;
  renderTagFilters();
  syncModeButtons();
  updateBoardHeader();
  const profilesBoard = qs('#profilesBoard');
  if (profilesBoard) profilesBoard.classList.add('hidden');
  const graphBoard = qs('#graphBoard');
  if (graphBoard) graphBoard.classList.add('hidden');
  const tasksBoard = qs('#tasksBoard');
  if (tasksBoard) tasksBoard.classList.add('hidden');
  renderEntries(state.entryCache, false);
  await loadEntries();
}

function switchTagsTab(name) {
  qs('#tagsTabListBtn')?.classList.toggle('active-tab', name === 'list');
  qs('#tagsTabCreateBtn')?.classList.toggle('active-tab', name === 'create');
  qs('#tagsListTab')?.classList.toggle('hidden', name !== 'list');
  qs('#tagsCreateTab')?.classList.toggle('hidden', name !== 'create');
}

function renderTagsList() {
  const box = qs('#tagsListTab');
  if (!box) return;
  const tags = asTagArray(state.tags);
  if (!tags.length) { box.innerHTML = `<div class="empty-state">${escapeHtml(t('tagsEmpty'))}</div>`; return; }
  box.innerHTML = tags.map((tag) => `
    <div class="tag-list-row">
      <div class="tag-list-main">${tagChipHtml(tag)}${tag.description ? `<div class="tag-list-description">${escapeHtml(tag.description)}</div>` : ''}</div>
      <div class="tag-list-actions">
        <button class="ghost-btn" title="${escapeAttr(t('editTagTitle'))}" onclick="editTag(${tag.id})">✎</button>
        <button class="danger-btn" title="${escapeAttr(t('deleteTagTitle'))}" onclick="deleteTag(${tag.id})">✕</button>
      </div>
    </div>`).join('');
}

const TAG_COLORS = ['#dbeafe','#e9d5ff','#fde68a','#bbf7d0','#fbcfe8','#fecaca','#c7d2fe','#a7f3d0','#fdba74','#94a3b8','#64748b','#334155'];
function renderTagColorOptions() {
  const box = qs('#tagColorOptions'); if (!box) return;
  box.innerHTML = '';

  const noneCol = document.createElement('div');
  noneCol.className = 'tag-color-none-col';
  const none = document.createElement('button');
  none.type='button';
  none.className=`tag-color-btn swatch no-choice ${!state.selectedTagColor ? 'active' : ''}`;
  none.title=t('noColor');
  none.setAttribute('aria-label', t('noColor'));
  none.innerHTML=iconSvg('noColor', 'tag-color-icon');
  none.onclick=()=>{state.selectedTagColor=''; renderTagColorOptions();};
  noneCol.appendChild(none);

  const grid = document.createElement('div');
  grid.className = 'tag-color-grid';
  TAG_COLORS.forEach((color)=>{
    const b=document.createElement('button');
    b.type='button';
    b.className=`tag-color-btn swatch ${state.selectedTagColor===color?'active':''}`;
    b.style.background=color;
    b.title=color;
    b.setAttribute('aria-label', color);
    b.onclick=()=>{state.selectedTagColor=color; renderTagColorOptions();};
    grid.appendChild(b);
  });

  box.append(noneCol, grid);
}

function renderTagIconOptions() {
  const box = qs('#tagIconOptions'); if (!box) return;
  box.innerHTML='';

  const noneCol = document.createElement('div');
  noneCol.className = 'tag-icon-none-col';
  const none = document.createElement('button');
  none.type='button';
  none.className=`tag-icon-btn no-choice ${!state.selectedTagIcon?'active':''}`;
  none.title=t('noIcon');
  none.setAttribute('aria-label', t('noIcon'));
  none.innerHTML=iconSvg('noColor', 'tag-option-svg');
  none.onclick=()=>{state.selectedTagIcon=''; renderTagIconOptions();};
  noneCol.appendChild(none);

  const grid = document.createElement('div');
  grid.className = 'tag-icon-grid';
  TAG_ICONS.filter((item)=>item.value).forEach((item)=>{
    const b=document.createElement('button');
    b.type='button';
    b.className=`tag-icon-btn ${state.selectedTagIcon===item.value?'active':''}`;
    b.title=item.label||t('noIcon');
    b.setAttribute('aria-label', item.label||t('noIcon'));
    b.innerHTML=tagIconHtml(item.value, 'tag-option-svg');
    b.onclick=()=>{state.selectedTagIcon=item.value; renderTagIconOptions();};
    grid.appendChild(b);
  });

  box.append(noneCol, grid);
}

function resetTagForm() {
  state.editingTagId = null; state.selectedTagColor = ''; state.selectedTagIcon = '';
  if (qs('#tagNameInput')) qs('#tagNameInput').value='';
  if (qs('#tagDescriptionInput')) qs('#tagDescriptionInput').value='';
  qs('#cancelTagEditBtn')?.classList.add('hidden');
  renderTagColorOptions(); renderTagIconOptions(); applyTranslations();
}

function openTagsModal() { qs('#tagsModal')?.classList.remove('hidden'); switchTagsTab('list'); loadTags().catch((e)=>pushStatus(e.message,'error')); }
function closeTagsModal() { qs('#tagsModal')?.classList.add('hidden'); }
function openCreateTagTab() { switchTagsTab('create'); applyTranslations(); }

async function saveTag() {
  const name = qs('#tagNameInput')?.value.trim() || '';
  const description = qs('#tagDescriptionInput')?.value.trim() || '';
  if (!name) return pushStatus(t('specifyTagName'), 'warn');
  const payload = { name, description, color: state.selectedTagColor, icon: state.selectedTagIcon };
  if (state.editingTagId) {
    await api(`/api/project/entry/0/tag/${state.editingTagId}`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    pushStatus(t('tagUpdated', { name }));
  } else {
    await api('/api/project/tags', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    pushStatus(t('tagCreated', { name }));
  }
  resetTagForm();
  switchTagsTab('list');
  await loadTags();
  if (state.currentProject) {
    if (state.currentMode === 'graph') {
      await refreshEntryCacheSilently();
      renderGraphBoard();
      renderEntries(state.entryCache, false);
      if (state.relationsModalEntryId) renderRelationsModal();
    } else {
      await loadEntries();
    }
  }
}

function editTag(tagId) {
  const tag = asTagArray(state.tags).find((item) => item.id === tagId);
  if (!tag) return;
  state.editingTagId = tagId; state.selectedTagColor = tag.color || ''; state.selectedTagIcon = tag.icon || '';
  qs('#tagNameInput').value = tag.name || ''; qs('#tagDescriptionInput').value = tag.description || '';
  qs('#cancelTagEditBtn')?.classList.remove('hidden');
  renderTagColorOptions(); renderTagIconOptions(); switchTagsTab('create'); applyTranslations();
}

async function deleteTag(tagId) {
  const tag = asTagArray(state.tags).find((item) => item.id === tagId);
  if (!tag) return;
  if (!(await showConfirmDialog(t('deleteTagConfirm', { name: tag.name || '' })))) return;
  await api(`/api/project/entry/0/tag/${tagId}`, { method:'DELETE' });
  pushStatus(t('tagDeleted', { name: tag.name || '' }), 'warn');
  await loadTags();
  if (state.currentProject) {
    if (state.currentMode === 'graph') {
      await refreshEntryCacheSilently();
      renderGraphBoard();
      renderEntries(state.entryCache, false);
      if (state.relationsModalEntryId) renderRelationsModal();
    } else {
      await loadEntries();
    }
  }
}

function renderEntryTagSelector() {
  const box = qs('#entryTagsList'); if (!box) return;
  const tags = asTagArray(state.tags);
  if (!tags.length) { box.innerHTML = `<div class="empty-state">${escapeHtml(t('tagsEmpty'))}</div>`; return; }
  box.innerHTML = tags.map((tag)=>`<label class="entry-tag-option" title="${escapeAttr(tag.name||'')}"><input type="checkbox" value="${tag.id}" ${state.entrySelectedTagIds.includes(tag.id)?'checked':''}><span class="entry-tag-option-label">${tagChipHtml(tag,true)}</span></label>`).join('');
}

async function openEntryTagsModal(entryId) {
  state.entryTagsEntryId = entryId;
  if (!state.tags.length) await loadTags();
  const assigned = asTagArray(await api(`/api/project/entry/${entryId}/tags`));
  state.entrySelectedTagIds = assigned.map((tag) => tag.id);
  renderEntryTagSelector();
  qs('#entryTagsModal')?.classList.remove('hidden');
}

function closeEntryTagsModal() { qs('#entryTagsModal')?.classList.add('hidden'); }

async function saveEntryTags() {
  const checked = qsa('#entryTagsList input[type="checkbox"]:checked').map((el) => Number(el.value)).filter(Boolean);
  await api(`/api/project/entry/${state.entryTagsEntryId}/tags`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ tag_ids: checked }) });
  closeEntryTagsModal();
  pushStatus(t('entryTagsUpdated', { id: state.entryTagsEntryId }));
  const applyToList = (arr) => asArray(arr).map((entry) => Number(entry.id) === Number(state.entryTagsEntryId) ? { ...entry, tags: asTagArray(state.tags).filter((tag) => checked.includes(tag.id)) } : entry);
  state.entryCache = applyToList(state.entryCache);
  state.trashCache = applyToList(state.trashCache);
  const currentList = state.currentMode === 'trash' ? state.trashCache : state.entryCache;
  const entry = currentList.find((item) => Number(item.id) === Number(state.entryTagsEntryId));
  const needsRerender = state.currentMode === 'trash' || !!state.activeTagFilter || !!state.activeFavoriteFilter;
  if (!needsRerender && entry && patchRenderedEntry(entry)) { refreshRelationIndicators(); if (state.relationsModalEntryId) renderRelationsModal(); return; }
  renderEntries(currentList, state.currentMode === 'trash');
  refreshRelationIndicators();
  if (state.relationsModalEntryId) renderRelationsModal();
}

function bindEvents() {
  const on = (selector, handler) => {
    const el = qs(selector);
    if (!el) return null;
    el.onclick = handler;
    return el;
  };
  const listen = (selector, eventName, handler) => {
    const el = qs(selector);
    if (!el) return null;
    el.addEventListener(eventName, handler);
    return el;
  };

  on('#pickParentBtn', () => chooseParentFolder().catch((e) => pushStatus(e.message, 'error')));
  qsa('[data-language-select]').forEach((el) => el.addEventListener('change', (e) => setLanguage(e.target.value)));
  on('#createProjectBtn', () => createProject().catch((e) => pushStatus(e.message, 'error')));
  on('#openProjectBtn', () => openProject().catch((e) => pushStatus(e.message, 'error')));
  on('#refreshRecentBtn', () => loadRecent().catch((e) => pushStatus(e.message, 'error')));
  on('#saveEntryBtn', () => saveEntry().catch((e) => pushStatus(e.message, 'error')));
  on('#clearEntryBtn', () => clearComposer());
  on('#openTagsBtn', () => openTagsModal());
  on('#openFolderBtn', () => openFolder().catch((e) => pushStatus(e.message, 'error')));
  on('#backToProjectsBtn', () => { state.statusReady = false; clearStatusFeed(); showScreen('#projectsScreen'); });
  on('#toggleSearchBtn', () => toggleSearchPanel());
  on('#showGraphBtn', () => loadGraphMode().catch((e) => pushStatus(e.message, 'error')));
  on('#showProfilesBtn', () => loadProfilesMode().catch((e) => pushStatus(e.message, 'error')));
  on('#showTaskListBtn', () => loadTaskListMode().catch((e) => pushStatus(e.message, 'error')));
  on('#showEntriesBtn', () => loadEntries().catch((e) => pushStatus(e.message, 'error')));
  on('#showTrashBtn', () => loadTrash().catch((e) => pushStatus(e.message, 'error')));
  on('#closeModalBtn', () => qs('#noteModal')?.classList.add('hidden'));
  on('#closeTasksModalBtn', () => closeTasksModal());
  on('#closeRelationsModalBtn', () => closeRelationsModal());
  on('#addTaskBtn', () => addTaskToEntry(state.tasksModalEntryId).catch((e) => pushStatus(e.message, 'error')));
  on('#toggleAllTasksBtn', () => toggleAllEntryTasks().catch((e) => pushStatus(e.message, 'error')));
  on('#deleteAllTasksBtn', () => deleteAllEntryTasks().catch((e) => pushStatus(e.message, 'error')));
  on('#closeProfileModalBtn', () => closeProfileModal());
  on('#copyProfileBtn', () => copyProfileTab().catch((e) => pushStatus(e.message, 'error')));
  on('#saveNoteBtn', () => saveNotes().catch((e) => pushStatus(e.message, 'error')));
  on('#closeEditModalBtn', () => qs('#editModal')?.classList.add('hidden'));
  on('#saveEditBtn', () => saveEditedText().catch((e) => pushStatus(e.message, 'error')));
  on('#closeMetadataModalBtn', () => qs('#metadataModal')?.classList.add('hidden'));
  on('#closeTagsModalBtn', () => closeTagsModal());
  on('#tagsTabListBtn', () => switchTagsTab('list'));
  on('#tagsTabCreateBtn', () => openCreateTagTab());
  on('#saveTagBtn', () => saveTag().catch((e) => pushStatus(e.message, 'error')));
  on('#cancelTagEditBtn', () => { resetTagForm(); switchTagsTab('list'); });
  on('#closeEntryTagsModalBtn', () => closeEntryTagsModal());
  on('#saveEntryTagsBtn', () => saveEntryTags().catch((e) => pushStatus(e.message, 'error')));
  on('#openCreateTagFromEntryBtn', () => { closeEntryTagsModal(); openTagsModal(); openCreateTagTab(); });
  on('#toggleTopRowBtn', () => toggleTopCollapsed());
  on('#closeImagePreviewBtn', () => closeImagePreview());
  on('#closeVideoPlayerBtn', () => closeVideoPreview());
  on('#videoPlayPauseBtn', () => toggleVideoPlayback());
  on('#videoSlowQuarterBtn', () => setVideoRate(0.25));
  on('#videoSlowHalfBtn', () => setVideoRate(0.5));
  on('#videoNormalBtn', () => setVideoRate(1));
  on('#videoFast2Btn', () => setVideoRate(2));
  on('#videoFast4Btn', () => setVideoRate(4));
  on('#videoFrameBackBtn', () => stepVideoFrame(-1));
  on('#videoFrameForwardBtn', () => stepVideoFrame(1));
  on('#videoRotateLeftBtn', () => rotateVideoPreview(-1));
  on('#videoRotateRightBtn', () => rotateVideoPreview(1));
  on('#videoZoomOutBtn', () => adjustVideoZoom(1/1.15));
  on('#videoZoomInBtn', () => adjustVideoZoom(1.15));
  on('#videoZoomResetBtn', () => resetVideoViewport());
  on('#videoMuteBtn', () => toggleVideoMute());
  on('#videoSaveFrameBtn', () => saveCurrentVideoFrame().catch((e)=>pushStatus(e.message,'error')));
  on('#videoMetaToggleBtn', () => toggleVideoMetaDetails());
  listen('#videoVolumeRange', 'input', setVideoVolume);
  listen('#videoTimeline', 'input', seekVideoFromRange);
  listen('#videoPlayerModal', 'click', (e) => { if (e.target.id === 'videoPlayerModal') closeVideoPreview(); });
  listen('#videoPlayerEl', 'loadedmetadata', syncVideoLoadedMeta);
  listen('#videoPlayerEl', 'loadeddata', hideVideoUnsupported);
  listen('#videoPlayerEl', 'canplay', hideVideoUnsupported);
  listen('#videoPlayerEl', 'playing', hideVideoUnsupported);
  listen('#videoPlayerEl', 'error', handleVideoPlaybackError);
  listen('#videoPlayerEl', 'timeupdate', handleVideoTimeUpdate);
  listen('#videoPlayerEl', 'play', updateVideoLabels);
  listen('#videoPlayerEl', 'pause', updateVideoLabels);
  listen('#videoStage', 'pointerdown', startVideoPan);
  listen('#videoStage', 'wheel', videoWheelZoom);
  on('#imageCropBtn', () => startCropMode());
  on('#imageApplyCropBtn', () => applyEditorCrop());
  on('#imageCancelCropBtn', () => cancelEditorCrop());
  on('#imageRotateLeftBtn', () => rotateEditorImage(-1));
  on('#imageRotateRightBtn', () => rotateEditorImage(1));
  on('#imageZoomInBtn', () => { if (state.imageEditor) { state.imageEditor.zoom = Math.min(state.imageEditor.maxZoom, state.imageEditor.zoom * 1.15); renderImageEditor(); } });
  on('#imageZoomOutBtn', () => { if (state.imageEditor) { state.imageEditor.zoom = Math.max(state.imageEditor.minZoom, state.imageEditor.zoom / 1.15); renderImageEditor(); } });
  on('#imageResetBtn', () => resetImageEdits());
  on('#imageToolPanBtn', () => setEditorTool('pan'));
  on('#imageToolLineBtn', () => setEditorTool('line'));
  on('#imageToolArrowBtn', () => setEditorTool('arrow'));
  on('#imageToolCircleBtn', () => setEditorTool('circle'));
  on('#imageDeleteShapeBtn', () => deleteSelectedShape());
  on('#imageUndoBtn', () => undoImageAction());
  on('#imageSaveNewBtn', () => saveEditedImage('new').catch((e)=>pushStatus(e.message,'error')));
  on('#imageReplaceBtn', () => saveEditedImage('replace').catch((e)=>pushStatus(e.message,'error')));
  on('#imageMetaToggleBtn', () => toggleImageMetaDetails());
  listen('#imageStrokeColor', 'input', (e) => { if (state.imageEditor) { state.imageEditor.strokeColor = e.target.value; state.imageEditorPrefs.strokeColor = e.target.value; } });
  listen('#imageStrokeWidth', 'input', (e) => { if (state.imageEditor) { const next = Number(e.target.value || 3); state.imageEditor.strokeWidth = next; state.imageEditorPrefs.strokeWidth = next; } });
  listen('#imagePreviewModal', 'click', (e) => { if (e.target.id === 'imagePreviewModal') closeImagePreview(); });
  listen('#metadataModal', 'click', (e) => { if (e.target.id === 'metadataModal') qs('#metadataModal')?.classList.add('hidden'); });
  listen('#tasksModal', 'click', (e) => { if (e.target.id === 'tasksModal') closeTasksModal(); });
  listen('#relationsModal', 'click', (e) => { if (e.target.id === 'relationsModal') closeRelationsModal(); });
  listen('#profileModal', 'click', (e) => { if (e.target.id === 'profileModal') closeProfileModal(); });
  listen('#imageEditorCanvas', 'pointerdown', imageEditorPointerDown);
  window.addEventListener('pointermove', imageEditorPointerMove);
  window.addEventListener('pointerup', imageEditorPointerUp);
  listen('#imageEditorCanvas', 'wheel', editorWheelZoom);
  window.addEventListener('resize', () => { if (state.imagePreviewOpen) renderImageEditor(); if (state.currentMode === 'graph' && state.graphExpanded) applyGraphExpandedBounds(); });
  on('#closeVideoPlayerBtn', () => closeVideoPreview());
  on('#videoPlayPauseBtn', () => toggleVideoPlayback());
  on('#videoRate025Btn', () => setVideoRate(0.25));
  on('#videoRate05Btn', () => setVideoRate(0.5));
  on('#videoRate1Btn', () => setVideoRate(1));
  on('#videoRate2Btn', () => setVideoRate(2));
  on('#videoRate4Btn', () => setVideoRate(4));
  on('#videoStepBackBtn', () => stepVideoFrame(-1));
  on('#videoStepForwardBtn', () => stepVideoFrame(1));
  on('#videoRotateLeftBtn', () => rotateVideoPreview(-1));
  on('#videoRotateRightBtn', () => rotateVideoPreview(1));
  on('#videoZoomInBtn', () => adjustVideoZoom(1.15));
  on('#videoZoomOutBtn', () => adjustVideoZoom(1/1.15));
  on('#videoZoomResetBtn', () => resetVideoViewport());
  on('#videoSaveFrameBtn', () => saveCurrentVideoFrame().catch((e)=>pushStatus(e.message,'error')));
  on('#videoMuteBtn', () => toggleVideoMute());
  on('#videoMetaToggleBtn', () => toggleVideoMetaDetails());
  listen('#videoVolumeRange', 'input', setVideoVolume);
  listen('#videoTimeline', 'input', seekVideoFromRange);
  listen('#videoPlayerModal', 'click', (e) => { if (e.target.id === 'videoPlayerModal') closeVideoPreview(); });
  listen('#videoPlayerEl', 'loadedmetadata', syncVideoLoadedMeta);
  listen('#videoPlayerEl', 'loadeddata', hideVideoUnsupported);
  listen('#videoPlayerEl', 'canplay', hideVideoUnsupported);
  listen('#videoPlayerEl', 'playing', () => { if(state.videoPlayer){state.videoPlayer.isPlaying=true; updateVideoPlayerLabels();} hideVideoUnsupported(); });
  listen('#videoPlayerEl', 'pause', () => { if(state.videoPlayer){state.videoPlayer.isPlaying=false; updateVideoPlayerLabels();} rememberVideoPosition(); });
  listen('#videoPlayerEl', 'timeupdate', handleVideoTimeUpdate);
  listen('#videoPlayerEl', 'ended', () => { if(state.videoPlayer){state.videoPlayer.isPlaying=false; updateVideoPlayerLabels();} rememberVideoPosition(); });
  listen('#videoPlayerEl', 'error', handleVideoPlaybackError);
  listen('#videoPlayerEl', 'wheel', videoWheelZoom);
  listen('#videoPlayerEl', 'pointerdown', startVideoPan);

  const entryText = qs('#entryText');
  if (entryText) {
    entryText.addEventListener('paste', (e) => {
      const clipboard = e.clipboardData;
      if (!clipboard) return;

      const imageFiles = [];
      for (const item of Array.from(clipboard.items || [])) {
        if (item.kind === 'file' && item.type && item.type.startsWith('image/')) {
          const rawFile = item.getAsFile();
          if (!rawFile) continue;
          const namedFile = new File([rawFile], rawFile.name || fileNameFromClipboard(rawFile, imageFiles.length), {
            type: rawFile.type,
            lastModified: rawFile.lastModified || Date.now(),
          });
          imageFiles.push(namedFile);
        }
      }

      const html = clipboard.getData('text/html') || '';
      const plain = clipboard.getData('text/plain') || '';
      const hiddenLinks = extractLinksFromHtml(html);

      if (imageFiles.length) {
        e.preventDefault();
        handleDrop(imageFiles);
        return;
      }

      if (hiddenLinks.length) {
        e.preventDefault();
        const textToInsert = plain || plainTextFromHtml(html);
        if (textToInsert) {
          insertTextAtCursor(entryText, textToInsert);
        }
        mergePendingHiddenLinks(hiddenLinks);
      }
    });
  }

  const dropzone = qs('#dropzone');
  const fileInput = qs('#fileInput');
  dropzone.addEventListener('click', (e) => {
    if (e.target.closest('.pending-file') || e.target.closest('.pending-remove-btn')) return;
    fileInput.click();
  });
  fileInput.addEventListener('click', (e) => e.stopPropagation());
  fileInput.addEventListener('change', (e) => {
    handleDrop(e.target.files);
    fileInput.value = '';
  });
  ['dragenter', 'dragover'].forEach((eventName) => dropzone.addEventListener(eventName, (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  }));
  ['dragleave', 'drop'].forEach((eventName) => dropzone.addEventListener(eventName, (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
  }));
  dropzone.addEventListener('drop', (e) => handleDrop(e.dataTransfer.files));
}

window.archiveLink = archiveLink;
window.copyEncoded = copyEncoded;
window.toggleFavorite = toggleFavorite;
window.rotateVideoPreview = rotateVideoPreview;
window.trashEntry = trashEntry;
window.restoreEntry = restoreEntry;
window.emptyTrash = emptyTrash;
window.purgeEntry = purgeEntry;
window.openNotes = openNotes;
window.showMetadata = showMetadata;
window.openEditModal = openEditModal;
window.openAttachmentLocation = openAttachmentLocation;
window.showConfirmDialog = showConfirmDialog;
window.openImagePreview = openImagePreview;
window.openVideoPreview = openVideoPreview;
window.seekSavedShot = seekSavedShot;
window.jumpToVideoShot = jumpToVideoShot;
window.toggleTopCollapsed = toggleTopCollapsed;
window.openEntryTagsModal = openEntryTagsModal;
window.editTag = editTag;
window.deleteTag = deleteTag;
window.openTasksModal = openTasksModal;
window.openRelationsModal = openRelationsModal;
window.toggleEntryRelation = toggleEntryRelation;
window.toggleTaskDone = toggleTaskDone;
window.toggleTaskImportant = toggleTaskImportant;
window.deleteTask = deleteTask;
window.handleTaskTextInput = handleTaskTextInput;
window.flushTaskSave = flushTaskSave;
window.jumpToEntry = jumpToEntry;
window.addProjectTask = addProjectTask;
window.selectGraphEntry = selectGraphEntry;
window.saveSelectedGraphMeta = saveSelectedGraphMeta;
window.loadGraphMode = loadGraphMode;

async function bootstrap() {
  bindEvents();
  state.language = await loadSavedLanguage();
  setLanguage(state.language, true);
  setTopCollapsed(false);
  updateParentFolderSummary();
  updateBoardHeader();
  setTopCollapsed(state.topCollapsed);
  loadRecent().catch((e) => console.error(e));
  loadCurrentProject().catch((e) => console.error(e));
}

bootstrap().catch((e) => console.error(e));

function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let val = n;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) { val /= 1024; idx += 1; }
  return `${val >= 10 || idx === 0 ? Math.round(val) : val.toFixed(1)} ${units[idx]}`;
}

function updateImageEditorLabels() {
  const map = [
    ['#imagePreviewTitle','imagePreview'], ['#closeImagePreviewBtn','closeImagePreviewTitle','title'],
    ['#imageCropBtn','imageToolsCrop'], ['#imageApplyCropBtn','imageToolsApplyCrop'], ['#imageCancelCropBtn','imageToolsCancelCrop'],
    ['#imageRotateLeftBtn','imageToolsRotateLeft'], ['#imageRotateRightBtn','imageToolsRotateRight'],
    ['#imageResetBtn','imageToolsReset'], ['#imageToolPanBtn','imageToolPan'], ['#imageToolLineBtn','imageToolLine'], ['#imageToolArrowBtn','imageToolArrow'], ['#imageToolCircleBtn','imageToolCircle'],
    ['#imageColorLabel','imageToolColor'], ['#imageThicknessLabel','imageToolThickness'], ['#imageDeleteShapeBtn','imageDeleteShape'], ['#imageUndoBtn','imageUndo'],
    ['#imageSaveNewBtn','imageSaveAsNew'], ['#imageReplaceBtn','imageReplaceCurrent'],
    ['#imageEditorUnsaved','imageUnsavedChanges'], ['#imageMetaTitle','metadataTitle'], ['#imageMetaToggleBtn', state.imageEditor?.detailsOpen ? 'imageMetaLess' : 'imageMetaMore']
  ];
  map.forEach(([sel,key,attr]) => {
    const el = qs(sel); if (!el) return;
    const val = t(key);
    if (attr === 'title') el.title = val; else el.textContent = val;
  });
}

function createImageEditorState() {
  const prefs = state.imageEditorPrefs || { activeTool: 'pan', strokeColor: '#00e6b8', strokeWidth: 3 };
  return {
    attachmentId: null,
    entryId: null,
    originalName: '',
    savedSrc: '',
    metadata: {},
    baseCanvas: null,
    baseCtx: null,
    zoom: 1,
    panX: 0,
    panY: 0,
    minZoom: 0.15,
    maxZoom: 8,
    dragging: false,
    cropMode: false,
    cropRect: null,
    cropHandle: null,
    activeTool: prefs.activeTool || 'pan',
    shapes: [],
    selectedShapeId: null,
    draftShape: null,
    draggingShape: null,
    lastPoint: null,
    strokeColor: prefs.strokeColor || '#00e6b8',
    strokeWidth: Number(prefs.strokeWidth || 3),
    dirty: false,
    detailsOpen: false,
  };
}

function ensureEditorCanvas() {
  const canvas = qs('#imageEditorCanvas');
  if (!canvas) return null;
  if (!state.imageEditor?.baseCanvas) {
    const base = document.createElement('canvas');
    state.imageEditor.baseCanvas = base;
    state.imageEditor.baseCtx = base.getContext('2d');
  }
  return canvas;
}

function resetImageViewport() {
  const editor = state.imageEditor; if (!editor || !editor.baseCanvas) return;
  const stage = qs('#imageEditorStage'); if (!stage) return;
  const padding = 24;
  const maxW = Math.max(260, stage.clientWidth - padding * 2);
  const maxH = Math.max(260, stage.clientHeight - padding * 2);
  const fit = Math.min(maxW / editor.baseCanvas.width, maxH / editor.baseCanvas.height, 1);
  editor.zoom = Math.max(editor.minZoom, fit || 1);
  editor.panX = 0; editor.panY = 0;
}

function setEditorDirty(flag = true) {
  if (!state.imageEditor) return;
  state.imageEditor.dirty = flag;
  qs('#imageEditorUnsaved')?.classList.toggle('hidden', !flag);
  updateImageEditorLabels();
}

function imageRectOnCanvas() {
  const editor = state.imageEditor;
  const canvas = qs('#imageEditorCanvas');
  if (!editor || !editor.baseCanvas || !canvas) return null;
  const w = editor.baseCanvas.width * editor.zoom;
  const h = editor.baseCanvas.height * editor.zoom;
  const x = (canvas.width - w) / 2 + editor.panX;
  const y = (canvas.height - h) / 2 + editor.panY;
  return { x, y, w, h };
}

function canvasPointFromEvent(e) {
  const canvas = qs('#imageEditorCanvas');
  if (!canvas) return { x: 0, y: 0 };
  const rect = canvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function imagePointFromCanvasPoint(pt) {
  const editor = state.imageEditor;
  const rect = imageRectOnCanvas();
  if (!editor || !rect) return null;
  return { x: (pt.x - rect.x) / editor.zoom, y: (pt.y - rect.y) / editor.zoom };
}

function clampImagePoint(pt) {
  const editor = state.imageEditor;
  if (!editor || !editor.baseCanvas) return pt;
  return {
    x: Math.max(0, Math.min(editor.baseCanvas.width, pt.x)),
    y: Math.max(0, Math.min(editor.baseCanvas.height, pt.y)),
  };
}

function normalizeRect(a, b) {
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
}

function cropRectToCanvasRect(rect) {
  const editor = state.imageEditor;
  const imgRect = imageRectOnCanvas();
  if (!editor || !imgRect || !rect) return null;
  return {
    x: imgRect.x + rect.x * editor.zoom,
    y: imgRect.y + rect.y * editor.zoom,
    w: rect.w * editor.zoom,
    h: rect.h * editor.zoom,
  };
}

function renderImageEditor() {
  const editor = state.imageEditor;
  const canvas = ensureEditorCanvas();
  const stage = qs('#imageEditorStage');
  if (!editor || !canvas || !stage || !editor.baseCanvas) return;
  const width = Math.max(320, Math.floor(stage.clientWidth));
  const height = Math.max(360, Math.floor(stage.clientHeight));
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  const imgRect = imageRectOnCanvas();
  if (!imgRect) return;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(editor.baseCanvas, imgRect.x, imgRect.y, imgRect.w, imgRect.h);

  const drawShape = (shape, selected = false) => {
    ctx.save();
    ctx.strokeStyle = shape.color || '#00e6b8';
    ctx.lineWidth = (shape.width || 3);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const toCanvas = (x, y) => ({ x: imgRect.x + x * editor.zoom, y: imgRect.y + y * editor.zoom });
    if (shape.type === 'circle') {
      const x = Math.min(shape.x1, shape.x2), y = Math.min(shape.y1, shape.y2);
      const w = Math.abs(shape.x2 - shape.x1), h = Math.abs(shape.y2 - shape.y1);
      const p = toCanvas(x, y); const rx = (w * editor.zoom) / 2, ry = (h * editor.zoom) / 2;
      ctx.beginPath(); ctx.ellipse(p.x + rx, p.y + ry, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
    } else {
      const p1 = toCanvas(shape.x1, shape.y1); const p2 = toCanvas(shape.x2, shape.y2);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      if (shape.type === 'arrow') {
        const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
        const len = 10 + shape.width * 1.5;
        ctx.beginPath();
        ctx.moveTo(p2.x, p2.y);
        ctx.lineTo(p2.x - len * Math.cos(angle - Math.PI / 6), p2.y - len * Math.sin(angle - Math.PI / 6));
        ctx.moveTo(p2.x, p2.y);
        ctx.lineTo(p2.x - len * Math.cos(angle + Math.PI / 6), p2.y - len * Math.sin(angle + Math.PI / 6));
        ctx.stroke();
      }
    }
    if (selected) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,.85)';
      ctx.setLineDash([5, 4]);
      const bounds = shapeBounds(shape);
      const p = toCanvas(bounds.x, bounds.y);
      ctx.strokeRect(p.x - 6, p.y - 6, bounds.w * editor.zoom + 12, bounds.h * editor.zoom + 12);
      ctx.restore();
    }
    ctx.restore();
  };

  editor.shapes.forEach((shape) => drawShape(shape, shape.id === editor.selectedShapeId));
  if (editor.draftShape) drawShape(editor.draftShape, false);

  if (editor.cropMode && editor.cropRect) {
    const crop = cropRectToCanvasRect(editor.cropRect);
    if (crop) {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,.42)';
      ctx.beginPath();
      ctx.rect(0, 0, width, height);
      ctx.rect(crop.x, crop.y, crop.w, crop.h);
      ctx.fill('evenodd');
      ctx.strokeStyle = '#00e6b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(crop.x, crop.y, crop.w, crop.h);
      ctx.fillStyle = '#00e6b8';
      [[crop.x, crop.y], [crop.x + crop.w, crop.y], [crop.x, crop.y + crop.h], [crop.x + crop.w, crop.y + crop.h]].forEach(([x, y]) => {
        ctx.fillRect(x - 4, y - 4, 8, 8);
      });
      ctx.restore();
    }
  }
  stage.classList.toggle('is-dragging', !!editor.dragging);
  stage.classList.toggle('is-drawing', ['line', 'arrow', 'circle'].includes(editor.activeTool));
  stage.classList.toggle('is-cropping', !!editor.cropMode);
  updateEditorCursor();
}

function shapeBounds(shape) {
  if (shape.type === 'circle') {
    const x = Math.min(shape.x1, shape.x2), y = Math.min(shape.y1, shape.y2);
    return { x, y, w: Math.abs(shape.x2 - shape.x1), h: Math.abs(shape.y2 - shape.y1) };
  }
  const x = Math.min(shape.x1, shape.x2), y = Math.min(shape.y1, shape.y2);
  return { x, y, w: Math.max(8, Math.abs(shape.x2 - shape.x1)), h: Math.max(8, Math.abs(shape.y2 - shape.y1)) };
}

function findShapeAt(imgPt) {
  const editor = state.imageEditor; if (!editor) return null;
  for (let i = editor.shapes.length - 1; i >= 0; i -= 1) {
    const shape = editor.shapes[i];
    const b = shapeBounds(shape);
    if (imgPt.x >= b.x - 8 && imgPt.x <= b.x + b.w + 8 && imgPt.y >= b.y - 8 && imgPt.y <= b.y + b.h + 8) return shape;
  }
  return null;
}

function applyCropToShapes(rect) {
  const editor = state.imageEditor; if (!editor) return;
  editor.shapes = editor.shapes.map((shape) => ({ ...shape, x1: shape.x1 - rect.x, y1: shape.y1 - rect.y, x2: shape.x2 - rect.x, y2: shape.y2 - rect.y }))
    .filter((shape) => {
      const b = shapeBounds(shape);
      return b.x + b.w >= 0 && b.y + b.h >= 0 && b.x <= rect.w && b.y <= rect.h;
    });
}

function rotatePoint90(x, y, w, h, dir) {
  if (dir > 0) return { x: h - y, y: x };
  return { x: y, y: w - x };
}

function rotateEditorImage(dir) {
  const editor = state.imageEditor; if (!editor || !editor.baseCanvas) return;
  const src = editor.baseCanvas;
  const dst = document.createElement('canvas');
  dst.width = src.height; dst.height = src.width;
  const ctx = dst.getContext('2d');
  ctx.save();
  if (dir > 0) { ctx.translate(dst.width, 0); ctx.rotate(Math.PI / 2); }
  else { ctx.translate(0, dst.height); ctx.rotate(-Math.PI / 2); }
  ctx.drawImage(src, 0, 0);
  ctx.restore();
  const w = src.width, h = src.height;
  editor.shapes = editor.shapes.map((shape) => {
    const p1 = rotatePoint90(shape.x1, shape.y1, w, h, dir);
    const p2 = rotatePoint90(shape.x2, shape.y2, w, h, dir);
    return { ...shape, x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y };
  });
  editor.baseCanvas = dst; editor.baseCtx = ctx; editor.selectedShapeId = null;
  resetImageViewport(); setEditorDirty(true); renderImageEditor();
}

function applyEditorCrop() {
  const editor = state.imageEditor; if (!editor || !editor.cropRect || !editor.baseCanvas) return;
  const rect = editor.cropRect;
  if (rect.w < 2 || rect.h < 2) return;
  const dst = document.createElement('canvas');
  dst.width = Math.round(rect.w); dst.height = Math.round(rect.h);
  const ctx = dst.getContext('2d');
  ctx.drawImage(editor.baseCanvas, rect.x, rect.y, rect.w, rect.h, 0, 0, dst.width, dst.height);
  editor.baseCanvas = dst; editor.baseCtx = ctx;
  applyCropToShapes(rect);
  editor.cropMode = false; editor.cropRect = null; editor.cropHandle = null;
  qs('#imageApplyCropBtn')?.classList.add('hidden');
  qs('#imageApplyCropBtn')?.classList.remove('active-tab');
  qs('#imageCancelCropBtn')?.classList.add('hidden');
  resetImageViewport(); setEditorDirty(true); renderImageEditor();
}

function cancelEditorCrop() {
  const editor = state.imageEditor; if (!editor) return;
  editor.cropMode = false; editor.cropRect = null; editor.cropHandle = null;
  qs('#imageApplyCropBtn')?.classList.add('hidden');
  qs('#imageApplyCropBtn')?.classList.remove('active-tab');
  qs('#imageCancelCropBtn')?.classList.add('hidden');
  renderImageEditor();
}

function setEditorTool(tool) {
  const editor = state.imageEditor; if (!editor) return;
  editor.activeTool = tool;
  ['#imageToolPanBtn','#imageToolLineBtn','#imageToolArrowBtn','#imageToolCircleBtn'].forEach((sel) => qs(sel)?.classList.remove('active-tab'));
  if (tool === 'pan') qs('#imageToolPanBtn')?.classList.add('active-tab');
  if (tool === 'line') qs('#imageToolLineBtn')?.classList.add('active-tab');
  if (tool === 'arrow') qs('#imageToolArrowBtn')?.classList.add('active-tab');
  if (tool === 'circle') qs('#imageToolCircleBtn')?.classList.add('active-tab');
  state.imageEditorPrefs.activeTool = tool;
}

function currentCropCursor(handle) {
  switch (handle) {
    case 'move': return 'grab';
    case 'nw':
    case 'se': return 'nwse-resize';
    case 'ne':
    case 'sw': return 'nesw-resize';
    case 'n':
    case 's': return 'ns-resize';
    case 'e':
    case 'w': return 'ew-resize';
    default: return 'default';
  }
}

function updateEditorCursor(canvasPt) {
  const editor = state.imageEditor;
  const canvas = qs('#imageEditorCanvas');
  if (!editor || !canvas) return;
  if (!canvasPt) {
    if (editor.dragging && editor.cropMode && editor.cropHandle) {
      canvas.style.cursor = currentCropCursor(editor.cropHandle);
      return;
    }
    if (!editor.cropMode) {
      if (['line','arrow','circle'].includes(editor.activeTool)) { canvas.style.cursor = 'crosshair'; return; }
      canvas.style.cursor = editor.activeTool === 'pan' ? 'grab' : 'default';
      return;
    }
    canvas.style.cursor = 'default';
    return;
  }
  if (editor.dragging) {
    if (editor.cropMode && editor.cropHandle) {
      canvas.style.cursor = currentCropCursor(editor.cropHandle);
      return;
    }
    canvas.style.cursor = editor.activeTool === 'pan' ? 'grabbing' : 'crosshair';
    return;
  }
  if (editor.cropMode) {
    const imgPt = clampImagePoint(imagePointFromCanvasPoint(canvasPt) || { x: 0, y: 0 });
    canvas.style.cursor = currentCropCursor(hitCropHandle(imgPt));
    return;
  }
  if (['line','arrow','circle'].includes(editor.activeTool)) {
    canvas.style.cursor = 'crosshair';
    return;
  }
  if (editor.activeTool === 'pan') {
    canvas.style.cursor = 'grab';
    return;
  }
  canvas.style.cursor = 'default';
}

function syncImageEditorControls() {
  const editor = state.imageEditor;
  if (!editor) return;
  const color = qs('#imageStrokeColor');
  const width = qs('#imageStrokeWidth');
  if (color) color.value = editor.strokeColor || '#00e6b8';
  if (width) width.value = String(editor.strokeWidth || 3);
  setEditorTool(editor.activeTool || 'pan');
}

function editorWheelZoom(e) {
  const editor = state.imageEditor; if (!editor || !editor.baseCanvas) return;
  e.preventDefault();
  const canvasPt = canvasPointFromEvent(e);
  const imagePt = imagePointFromCanvasPoint(canvasPt) || { x: editor.baseCanvas.width / 2, y: editor.baseCanvas.height / 2 };
  const delta = e.deltaY > 0 ? 0.9 : 1.1;
  const nextZoom = Math.max(editor.minZoom, Math.min(editor.maxZoom, editor.zoom * delta));
  if (nextZoom === editor.zoom) return;
  editor.zoom = nextZoom;
  const canvas = qs('#imageEditorCanvas');
  if (canvas) {
    editor.panX = canvasPt.x - imagePt.x * editor.zoom - (canvas.width - editor.baseCanvas.width * editor.zoom) / 2;
    editor.panY = canvasPt.y - imagePt.y * editor.zoom - (canvas.height - editor.baseCanvas.height * editor.zoom) / 2;
  }
  renderImageEditor();
}

function hitCropHandle(imgPt) {
  const editor = state.imageEditor; if (!editor?.cropRect) return null;
  const r = editor.cropRect; const d = 12 / Math.max(editor.zoom, 0.4);
  const points = { nw:[r.x,r.y], ne:[r.x+r.w,r.y], sw:[r.x,r.y+r.h], se:[r.x+r.w,r.y+r.h] };
  for (const [key,[x,y]] of Object.entries(points)) {
    if (Math.abs(imgPt.x - x) <= d && Math.abs(imgPt.y - y) <= d) return key;
  }
  if (imgPt.x >= r.x && imgPt.x <= r.x+r.w && imgPt.y >= r.y && imgPt.y <= r.y+r.h) return 'move';
  return null;
}

function updateCropRect(startRect, handle, current) {
  let { x, y, w, h } = startRect;
  const editor = state.imageEditor;
  if (!editor?.baseCanvas) return startRect;
  const maxW = editor.baseCanvas.width;
  const maxH = editor.baseCanvas.height;
  if (handle === 'move') {
    const offset = editor.cropDragOffset || { x: 0, y: 0 };
    x = Math.max(0, Math.min(maxW - w, current.x - offset.x));
    y = Math.max(0, Math.min(maxH - h, current.y - offset.y));
    return { x, y, w, h };
  }
  let left = x, top = y, right = x + w, bottom = y + h;
  if (handle.includes('n')) top = Math.max(0, Math.min(maxH, current.y));
  if (handle.includes('s')) bottom = Math.max(0, Math.min(maxH, current.y));
  if (handle.includes('w')) left = Math.max(0, Math.min(maxW, current.x));
  if (handle.includes('e')) right = Math.max(0, Math.min(maxW, current.x));
  x = Math.min(left, right);
  y = Math.min(top, bottom);
  w = Math.max(1, Math.abs(right - left));
  h = Math.max(1, Math.abs(bottom - top));
  x = Math.max(0, Math.min(maxW - w, x));
  y = Math.max(0, Math.min(maxH - h, y));
  return { x, y, w, h };
}

function imageEditorPointerDown(e) {
  const editor = state.imageEditor; if (!editor || !editor.baseCanvas) return;
  qs('#imageEditorCanvas')?.setPointerCapture?.(e.pointerId);
  const pt = clampImagePoint(imagePointFromCanvasPoint(canvasPointFromEvent(e)) || { x: 0, y: 0 });
  editor.lastPoint = pt;
  const stage = qs('#imageEditorStage');
  if (editor.cropMode) {
    editor.cropHandle = editor.cropRect ? hitCropHandle(pt) : null;
    if (editor.cropHandle) {
      editor.dragging = true;
      editor.cropStart = { ...editor.cropRect };
      editor.cropPointerStart = { ...pt };
      editor.cropDragOffset = editor.cropHandle === 'move'
        ? { x: pt.x - editor.cropRect.x, y: pt.y - editor.cropRect.y }
        : null;
      editor.lastPoint = pt;
    }
    renderImageEditor();
    return;
  }
  const hit = findShapeAt(pt);
  if (hit) {
    editor.selectedShapeId = hit.id;
    editor.dragging = true;
    editor.draggingShape = { id: hit.id, startPoint: pt, startShape: { ...hit } };
    renderImageEditor();
    return;
  }
  if (editor.activeTool === 'pan') {
    editor.selectedShapeId = null;
    editor.dragging = true;
    editor.dragCanvasPoint = canvasPointFromEvent(e);
    stage?.classList.add('is-dragging');
    renderImageEditor();
    return;
  }
  const shape = { id: Date.now() + Math.random(), type: editor.activeTool, x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y, color: editor.strokeColor, width: Number(editor.strokeWidth || 3) };
  editor.draftShape = shape;
  editor.dragging = true;
  renderImageEditor();
}

function imageEditorPointerMove(e) {
  const editor = state.imageEditor; if (!editor) return;
  const canvasPt = canvasPointFromEvent(e);
  const pt = clampImagePoint(imagePointFromCanvasPoint(canvasPt) || { x: 0, y: 0 });
  if (!editor.dragging) {
    updateEditorCursor(canvasPt);
    return;
  }
  if (editor.cropMode) {
    if (editor.cropHandle) {
      const baseRect = editor.cropStart || editor.cropRect;
      editor.cropRect = updateCropRect(baseRect, editor.cropHandle, pt);
      if (editor.cropHandle === 'move') editor.lastPoint = pt;
    }
    renderImageEditor();
    return;
  }
  if (editor.draggingShape) {
    const target = editor.shapes.find((shape) => shape.id === editor.draggingShape.id);
    if (!target) return;
    const dx = pt.x - editor.draggingShape.startPoint.x;
    const dy = pt.y - editor.draggingShape.startPoint.y;
    Object.assign(target, { x1: editor.draggingShape.startShape.x1 + dx, y1: editor.draggingShape.startShape.y1 + dy, x2: editor.draggingShape.startShape.x2 + dx, y2: editor.draggingShape.startShape.y2 + dy });
    renderImageEditor();
    return;
  }
  if (editor.activeTool === 'pan' && editor.dragCanvasPoint) {
    const cur = canvasPointFromEvent(e);
    editor.panX += cur.x - editor.dragCanvasPoint.x;
    editor.panY += cur.y - editor.dragCanvasPoint.y;
    editor.dragCanvasPoint = cur;
    renderImageEditor();
    return;
  }
  if (editor.draftShape) {
    editor.draftShape.x2 = pt.x; editor.draftShape.y2 = pt.y;
    renderImageEditor();
  }
}

function imageEditorPointerUp(e) {
  const editor = state.imageEditor; if (!editor) return;
  qs('#imageEditorCanvas')?.releasePointerCapture?.(e?.pointerId);
  if (editor.draggingShape) { editor.draggingShape = null; editor.dragging = false; setEditorDirty(true); renderImageEditor(); return; }
  if (editor.activeTool === 'pan' && editor.dragCanvasPoint) { editor.dragCanvasPoint = null; editor.dragging = false; renderImageEditor(); return; }
  if (editor.draftShape) {
    const b = shapeBounds(editor.draftShape);
    if (b.w > 2 || b.h > 2) {
      editor.shapes.push(editor.draftShape);
      editor.selectedShapeId = editor.draftShape.id;
      setEditorDirty(true);
    }
    editor.draftShape = null;
  }
  editor.dragging = false;
  editor.cropHandle = null;
  editor.cropDragOffset = null;
  updateEditorCursor();
  renderImageEditor();
}

function updateImageMetaSummary() {
  const editor = state.imageEditor; const box = qs('#imageMetaSummary'); const details = qs('#imageMetaDetails');
  if (!editor || !box || !details) return;
  const meta = editor.metadata || {};
  const filename = editor.originalName || '';
  const format = (filename.split('.').pop() || '').toUpperCase() || (meta.mime_type || '');
  const resolution = meta.width && meta.height ? `${meta.width} × ${meta.height}` : t('dash');
  const rows = [
    [t('imageMetaFilename'), filename || t('dash')],
    [t('imageMetaFormat'), format || t('dash')],
    [t('imageMetaSize'), formatBytes(meta.size_bytes)],
    [t('imageMetaResolution'), resolution],
    [t('imageMetaExif'), Object.keys(meta || {}).length > 2 ? t('imageMetaYes') : t('imageMetaNo')],
  ];
  box.innerHTML = rows.map(([k,v]) => `<div class="image-meta-row"><div class="image-meta-label">${escapeHtml(k)}</div><div class="image-meta-value">${escapeHtml(String(v || t('dash')))}</div></div>`).join('');
  details.textContent = JSON.stringify(meta, null, 2);
}

async function loadImageIntoEditor(src, name) {
  const editor = state.imageEditor;
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  await img.decode();
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  editor.baseCanvas = canvas; editor.baseCtx = ctx; editor.originalName = name || editor.originalName;
  resetImageViewport(); renderImageEditor();
}

async function openImagePreview(attachmentId, title = t('imagePreview')) {
  const modal = qs('#imagePreviewModal');
  if (!modal) return;
  state.imageEditor = createImageEditorState();
  state.imageEditor.attachmentId = attachmentId;
  state.imageEditor.originalName = decodeURIComponent(title || t('imagePreview'));
  state.imageEditor.savedSrc = `/api/project/attachment/${attachmentId}/view?ts=${Date.now()}`;
  modal.classList.remove('hidden');
  state.imagePreviewOpen = true;
  updateImageEditorLabels();
  const [meta, entryList] = await Promise.all([
    api(`/api/project/attachment/${attachmentId}/meta`).catch(() => ({})),
    state.currentMode === 'trash' ? Promise.resolve(state.trashCache) : Promise.resolve(state.entryCache),
  ]);
  state.imageEditor.metadata = meta || {};
  const hostEntry = (entryList || []).find((entry) => (entry.files || []).some((file) => file.id === attachmentId));
  state.imageEditor.entryId = hostEntry?.id || null;
  updateImageMetaSummary();
  syncImageEditorControls();
  await loadImageIntoEditor(state.imageEditor.savedSrc, state.imageEditor.originalName);
  setEditorDirty(false);
}

function closeImagePreview() {
  const modal = qs('#imagePreviewModal');
  if (modal) modal.classList.add('hidden');
  if (state.imageEditor) {
    state.imageEditorPrefs = {
      activeTool: state.imageEditor.activeTool || 'pan',
      strokeColor: state.imageEditor.strokeColor || '#00e6b8',
      strokeWidth: Number(state.imageEditor.strokeWidth || 3),
    };
  }
  state.imagePreviewOpen = false;
  state.imageEditor = null;
}

function toggleImageMetaDetails() {
  const editor = state.imageEditor; if (!editor) return;
  editor.detailsOpen = !editor.detailsOpen;
  qs('#imageMetaDetails')?.classList.toggle('hidden', !editor.detailsOpen);
  updateImageEditorLabels();
}

function startCropMode() {
  const editor = state.imageEditor; if (!editor || !editor.baseCanvas) return;
  editor.cropMode = true;
  editor.cropRect = { x: 0, y: 0, w: editor.baseCanvas.width, h: editor.baseCanvas.height };
  qs('#imageApplyCropBtn')?.classList.remove('hidden');
  qs('#imageApplyCropBtn')?.classList.add('active-tab');
  qs('#imageCancelCropBtn')?.classList.remove('hidden');
  renderImageEditor();
}

function resetImageEdits() {
  const editor = state.imageEditor; if (!editor) return;
  editor.shapes = []; editor.selectedShapeId = null; editor.cropMode = false; editor.cropRect = null; editor.draftShape = null; editor.detailsOpen = false;
  qs('#imageApplyCropBtn')?.classList.add('hidden'); qs('#imageCancelCropBtn')?.classList.add('hidden');
  loadImageIntoEditor(editor.savedSrc, editor.originalName).then(() => { syncImageEditorControls(); setEditorDirty(false); });
}

function deleteSelectedShape() {
  const editor = state.imageEditor; if (!editor || !editor.selectedShapeId) return;
  editor.shapes = editor.shapes.filter((shape) => shape.id !== editor.selectedShapeId);
  editor.selectedShapeId = null; setEditorDirty(true); renderImageEditor();
}

function undoImageAction() {
  const editor = state.imageEditor; if (!editor) return;
  if (editor.shapes.length) {
    editor.shapes.pop(); editor.selectedShapeId = null; setEditorDirty(true); renderImageEditor();
  }
}

function buildEditedImageBlob(filenameHint = 'edited.png') {
  const editor = state.imageEditor; if (!editor || !editor.baseCanvas) return Promise.reject(new Error('no editor'));
  const out = document.createElement('canvas');
  out.width = editor.baseCanvas.width; out.height = editor.baseCanvas.height;
  const ctx = out.getContext('2d');
  ctx.drawImage(editor.baseCanvas, 0, 0);
  editor.shapes.forEach((shape) => {
    ctx.save();
    ctx.strokeStyle = shape.color || '#00e6b8';
    ctx.lineWidth = shape.width || 3;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (shape.type === 'circle') {
      const x = Math.min(shape.x1, shape.x2), y = Math.min(shape.y1, shape.y2);
      const w = Math.abs(shape.x2 - shape.x1), h = Math.abs(shape.y2 - shape.y1);
      ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(shape.x1, shape.y1); ctx.lineTo(shape.x2, shape.y2); ctx.stroke();
      if (shape.type === 'arrow') {
        const angle = Math.atan2(shape.y2 - shape.y1, shape.x2 - shape.x1);
        const len = 12 + shape.width * 1.5;
        ctx.beginPath();
        ctx.moveTo(shape.x2, shape.y2);
        ctx.lineTo(shape.x2 - len * Math.cos(angle - Math.PI / 6), shape.y2 - len * Math.sin(angle - Math.PI / 6));
        ctx.moveTo(shape.x2, shape.y2);
        ctx.lineTo(shape.x2 - len * Math.cos(angle + Math.PI / 6), shape.y2 - len * Math.sin(angle + Math.PI / 6));
        ctx.stroke();
      }
    }
    ctx.restore();
  });
  return new Promise((resolve, reject) => out.toBlob((blob) => blob ? resolve(blob) : reject(new Error('blob failed')), 'image/png'));
}

function editedFileName(originalName) {
  const raw = String(originalName || 'image.png');
  const idx = raw.lastIndexOf('.');
  const stem = idx > 0 ? raw.slice(0, idx) : raw;
  return `${stem}_edited.png`;
}

async function saveEditedImage(mode) {
  const editor = state.imageEditor; if (!editor) return;
  if (mode === 'replace' && !(await showConfirmDialog(t('imageReplaceConfirm')))) return;
  const blob = await buildEditedImageBlob();
  const form = new FormData();
  form.append('image', blob, editedFileName(editor.originalName));
  form.append('filename', editedFileName(editor.originalName));
  const url = `/api/project/attachment/${editor.attachmentId}/${mode === 'replace' ? 'edit-replace' : 'edit-new'}`;
  await api(url, { method: 'POST', body: form });
  pushStatus(t(mode === 'replace' ? 'imageReplacedCurrent' : 'imageSavedNew'));
  setEditorDirty(false);
  if (mode === 'replace') {
    const freshTs = Date.now();
    state.attachmentPreviewNonce = freshTs;
    editor.savedSrc = `/api/project/attachment/${editor.attachmentId}/view?ts=${freshTs}`;
    editor.originalName = editedFileName(editor.originalName);
    editor.metadata = await api(`/api/project/attachment/${editor.attachmentId}/meta`).catch(() => editor.metadata || {});
    updateImageMetaSummary();
    await loadImageIntoEditor(editor.savedSrc, editor.originalName);
    syncImageEditorControls();
  }
  if (state.currentMode === 'graph') { await refreshEntryCacheSilently(); renderGraphBoard(); renderEntries(state.entryCache, false); } else if (state.currentMode === 'profiles') { await refreshEntryCacheSilently(); await loadProfilesCache(); renderProfilesBoard(); renderEntries(state.entryCache, false); } else { await loadEntries(); }
}




const VIDEO_PROGRESS_PREFIX = 'osint-stividor-video-progress:';
const VIDEO_SHOTS_PREFIX = 'osint-stividor-video-shots:';

function currentVideoProjectScope() {
  const raw = state.currentProject?.path || state.currentProject?.name || 'global';
  return encodeURIComponent(String(raw));
}
function videoStoreKey(prefix, id) {
  return `${prefix}${currentVideoProjectScope()}:${id}`;
}
function readVideoStore(prefix, id, fallback) {
  try { const raw = localStorage.getItem(videoStoreKey(prefix, id)); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
function writeVideoStore(prefix, id, value) {
  try { localStorage.setItem(videoStoreKey(prefix, id), JSON.stringify(value)); } catch {}
}
function clearVideoStore(prefix, id) {
  try { localStorage.removeItem(videoStoreKey(prefix, id)); } catch {}
}
function formatTimecode(totalSeconds) {
  const totalMs = Math.max(0, Math.round((Number(totalSeconds) || 0) * 1000));
  const h = Math.floor(totalMs / 3600000);
  const m = Math.floor((totalMs % 3600000) / 60000);
  const s = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(ms).padStart(3,'0')}`;
}
function createVideoPlayerState() { return { attachmentId:null, originalName:'', metadata:{}, savedTime:0, zoom:1, panX:0, panY:0, rotation:0, shots:[], detailsOpen:false, isPlaying:false, dragStart:null }; }

function normalizeVideoShots(shots){
  const arr = asArray(shots).map((shot)=>({
    time: Number(shot && shot.time || 0),
    label: String((shot && shot.label) || formatTimecode(Number(shot && shot.time || 0))),
    entryId: shot && shot.entryId != null && shot.entryId !== '' ? Number(shot.entryId) : null,
  })).filter((shot)=>Number.isFinite(shot.time) && shot.time >= 0);
  arr.sort((a,b)=>a.time-b.time);
  return arr;
}
function persistVideoShots(){
  const vp = state.videoPlayer;
  if(!vp || !vp.attachmentId) return;
  const normalized = normalizeVideoShots(vp.shots);
  vp.shots = normalized;
  if (!normalized.length) {
    clearVideoStore(VIDEO_SHOTS_PREFIX, vp.attachmentId);
    return;
  }
  writeVideoStore(VIDEO_SHOTS_PREFIX, vp.attachmentId, normalized);
}
function currentEntryIdSet(){
  return new Set(asArray(state.entryCache).map((entry)=>Number(entry && entry.id)).filter((id)=>Number.isFinite(id) && id > 0));
}
function visibleVideoShots(shots){
  const entryIds = currentEntryIdSet();
  return normalizeVideoShots(shots).filter((shot)=>!shot.entryId || entryIds.has(Number(shot.entryId)));
}
function reconcileVideoShotsWithEntries(entries){
  state.entryCache = asArray(entries);
  const vp = state.videoPlayer;
  if(vp && vp.attachmentId){
    vp.shots = normalizeVideoShots(vp.shots);
    persistVideoShots();
    renderVideoShotLog();
  }
  try{
    const scopePrefix = `${VIDEO_SHOTS_PREFIX}${currentVideoProjectScope()}:`;
    for (const key of Object.keys(localStorage)){
      if(!key.startsWith(scopePrefix)) continue;
      const raw = JSON.parse(localStorage.getItem(key) || '[]');
      const normalized = normalizeVideoShots(raw);
      if (normalized.length) localStorage.setItem(key, JSON.stringify(normalized));
      else localStorage.removeItem(key);
    }
  }catch{}
}

function applyVideoTransform(){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp||!video) return; clampVideoPan(); const rotation = vp.rotation || 0; if((vp.zoom||1) <= 1 && Math.abs(vp.panX||0) < 0.5 && Math.abs(vp.panY||0) < 0.5 && rotation === 0){ video.style.transform='none'; return; } video.style.transform=`translate(${vp.panX}px, ${vp.panY}px) rotate(${rotation}deg) scale(${vp.zoom})`; }
function updateVideoLabels(){ return updateVideoPlayerLabels(); }
function updateVideoPlayerLabels(){ const vp=state.videoPlayer; const playBtn=qs('#videoPlayPauseBtn'); const icon=qs('#videoPlayPauseIcon'); const mt=qs('#videoMetaToggleBtn'); const video=qs('#videoPlayerEl'); const glyph = vp?.isPlaying ? '❚❚' : '▶'; if(icon) icon.textContent = glyph; if(playBtn && !icon) playBtn.textContent = glyph; if(mt) mt.textContent = vp?.detailsOpen ? t('less') : t('more'); if(playBtn){ playBtn.title=t('playTitle'); playBtn.setAttribute('aria-label', t('playTitle')); } const left=qs('#videoRotateLeftBtn'), right=qs('#videoRotateRightBtn'); if(left) left.title=t('videoRotateLeftTitle'); if(right) right.title=t('videoRotateRightTitle'); const rate = Number(video?.playbackRate || 1); const map=[['#videoSlowQuarterBtn',0.25],['#videoSlowHalfBtn',0.5],['#videoNormalBtn',1],['#videoFast2Btn',2],['#videoFast4Btn',4]]; map.forEach(([sel,val])=>qs(sel)?.classList.toggle('active-tab', Math.abs(rate-val) < 0.001)); }
function updateVideoMetaSummary(){ const vp=state.videoPlayer, box=qs('#videoMetaSummary'), details=qs('#videoMetaDetails'), video=qs('#videoPlayerEl'); if(!vp||!box||!details) return; const meta=Object.assign({}, vp.metadata||{}); if(video?.videoWidth) meta.width=video.videoWidth; if(video?.videoHeight) meta.height=video.videoHeight; if(Number.isFinite(video?.duration)) meta.duration=video.duration; const rows=[[t('imageMetaFilename'), vp.originalName||t('dash')],[t('imageMetaFormat'), (vp.originalName.split('.').pop()||'').toUpperCase()||t('dash')],[t('imageMetaSize'), formatBytes(meta.size_bytes)],[t('imageMetaResolution'), meta.width&&meta.height?`${meta.width} × ${meta.height}`:t('dash')],['Длительность', Number.isFinite(meta.duration)?formatTimecode(meta.duration):t('dash')]]; box.innerHTML=rows.map(([k,v])=>`<div class="image-meta-row"><div class="image-meta-label">${escapeHtml(k)}</div><div class="image-meta-value">${escapeHtml(String(v||t('dash')))}</div></div>`).join(''); details.textContent=JSON.stringify(meta,null,2); }
function renderVideoShotLog(){ const vp=state.videoPlayer, list=qs('#videoShotLogList'); if(!vp||!list) return; vp.shots = normalizeVideoShots(vp.shots); const shots = visibleVideoShots(vp.shots); if(!shots.length){ list.innerHTML=`<div class="empty-state" style="padding:0">${escapeHtml(t('dash'))}</div>`; return; } list.innerHTML=shots.map((shot,idx)=>`<div class="video-shot-log-item"><button type="button" class="video-shot-time-btn" title="${escapeAttr(shot.label)}" onclick="jumpToVideoShot(${idx})">${escapeHtml(shot.label)}</button>${shot.entryId ? `<button type="button" class="ghost-btn video-shot-delete" title="${escapeAttr(t('delete'))}" onclick="deleteVideoShot(${idx})">✕</button>` : ''}</div>`).join(''); }
function jumpToVideoShot(index){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp||!video) return; const shots = visibleVideoShots(vp.shots); if(!shots[index]) return; video.currentTime=shots[index].time; }
function seekSavedShot(index){ jumpToVideoShot(index); }
async function deleteVideoShot(index){ const vp=state.videoPlayer; if(!vp) return; const shots = visibleVideoShots(vp.shots); if(!shots[index]) return; const shot = shots[index]; if(shot.entryId){ await api(`/api/project/entry/${shot.entryId}/trash`, { method:'POST' }); pushStatus(t('movedToTrash', { id: shot.entryId }), 'warn'); } vp.shots = normalizeVideoShots(vp.shots).filter((item)=>!(item.entryId && shot.entryId && Number(item.entryId)===Number(shot.entryId) && item.label===shot.label)); persistVideoShots(); renderVideoShotLog(); await loadEntries(); }
async function openVideoPreview(attachmentId, title=''){ const modal=qs('#videoPlayerModal'), video=qs('#videoPlayerEl'); if(!modal||!video) return; state.videoPlayer=createVideoPlayerState(); state.videoPlayer.attachmentId=attachmentId; state.videoPlayer.originalName=decodeURIComponent(title||'video'); state.videoPlayer.savedTime=Number(readVideoStore(VIDEO_PROGRESS_PREFIX, attachmentId, 0)||0); state.videoPlayer.shots=normalizeVideoShots(readVideoStore(VIDEO_SHOTS_PREFIX, attachmentId, [])||[]); state.videoPlayer.metadata=await api(`/api/project/attachment/${attachmentId}/meta`).catch(()=>({})); hideVideoUnsupported(); video.src=`/api/project/attachment/${attachmentId}/view`; modal.classList.remove('hidden'); updateVideoVolumeUI(); updateVideoPlayerLabels(); updateVideoMetaSummary(); renderVideoShotLog(); }
function closeVideoPreview(){ const modal=qs('#videoPlayerModal'), video=qs('#videoPlayerEl'); rememberVideoPosition(); if(video){ video.pause(); video.removeAttribute('src'); video.load(); video.style.transform='none'; } const stage=qs('#videoStage'); if(stage) stage.classList.remove('is-dragging'); hideVideoUnsupported(); if(modal) modal.classList.add('hidden'); state.videoPlayer=null; }
function rememberVideoPosition(){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp||!video) return; vp.savedTime=Number(video.currentTime||0); writeVideoStore(VIDEO_PROGRESS_PREFIX, vp.attachmentId, vp.savedTime); }
function hideVideoUnsupported(){ qs('#videoUnsupportedOverlay')?.classList.add('hidden'); }
function syncVideoLoadedMeta(){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp||!video) return; if(vp.savedTime>0){ try{ video.currentTime=Math.min(vp.savedTime, Math.max(0,(video.duration||vp.savedTime)-0.05)); }catch{} } updateVideoMetaSummary(); renderVideoTimeline(); resetVideoViewport(); hideVideoUnsupported(); }
function handleVideoPlaybackError(){ const video=qs('#videoPlayerEl'); const box=qs('#videoUnsupportedOverlay'); const text=qs('#videoUnsupportedText'); if(!video||!box) return; if(video.readyState >= 2 || video.videoWidth > 0 || Number.isFinite(video.duration)) { box.classList.add('hidden'); return; } if(!(video.error)) return; if(text) text.textContent=t('unsupported'); box.classList.remove('hidden'); }
function renderVideoTimeline(){ const video=qs('#videoPlayerEl'), range=qs('#videoTimeline'), cur=qs('#videoCurrentTime'), dur=qs('#videoDuration'); if(!video||!range||!cur||!dur) return; const duration=Number(video.duration||0); cur.textContent=formatTimecode(video.currentTime||0); dur.textContent=formatTimecode(duration); const value = duration>0 ? Math.round(((video.currentTime||0)/duration)*1000) : 0; range.value = String(value); range.style.setProperty('--video-timeline-pct', `${value/10}%`); }
function handleVideoTimeUpdate(){ renderVideoTimeline(); rememberVideoPosition(); }
function toggleVideoPlayback(){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp||!video) return; if(video.paused){ video.play().catch(()=>{}); vp.isPlaying=true; } else { video.pause(); vp.isPlaying=false; } updateVideoPlayerLabels(); }
function setVideoRate(rate){ const video=qs('#videoPlayerEl'); if(video){ video.playbackRate=rate; updateVideoPlayerLabels(); } }
function updateVideoVolumeUI(){ const video=qs('#videoPlayerEl'), btn=qs('#videoMuteBtn'), range=qs('#videoVolumeRange'); if(!video) return; const val=video.muted?0:video.volume; if(btn) btn.textContent = val===0 ? '🔇' : (val<0.5 ? '🔉' : '🔊'); if(range){ const pct=Math.round((video.muted?0:video.volume)*100); if(String(range.value)!==String(pct)) range.value=String(pct); range.style.setProperty('--video-volume-pct', pct + '%'); } }
function toggleVideoMute(){ const video=qs('#videoPlayerEl'); if(!video) return; if(video.muted || video.volume===0){ video.muted=false; if(!video.volume || video.volume===0) video.volume=1; } else { video.muted=true; } updateVideoVolumeUI(); }
function setVideoVolume(e){ const video=qs('#videoPlayerEl'), range=qs('#videoVolumeRange'); if(!video||!range) return; const raw=Number(range.value||0); const max=Number(range.max||100) || 100; const val=Math.max(0,Math.min(1,raw/max)); video.muted=false; video.volume=val; if(val===0) video.muted=true; updateVideoVolumeUI(); }
function stepVideoFrame(direction){ const video=qs('#videoPlayerEl'); if(!video) return; video.pause(); if(state.videoPlayer) state.videoPlayer.isPlaying=false; const step=0.04; video.currentTime=Math.max(0,Math.min(video.duration||0,(video.currentTime||0)+direction*step)); updateVideoPlayerLabels(); }
function seekVideoFromRange(e){ const video=qs('#videoPlayerEl'); const range=qs('#videoTimeline'); if(!video||!Number(video.duration)||!range) return; const raw = Number(e.target.value||0); range.style.setProperty('--video-timeline-pct', `${raw/10}%`); video.currentTime=(raw/1000)*video.duration; }
function clampVideoPan(){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'), stage=qs('#videoStage'); if(!vp||!video||!stage) return; const rect=video.getBoundingClientRect(); const baseW=(rect.width||video.clientWidth||video.videoWidth||0)/Math.max(vp.zoom||1,1); const baseH=(rect.height||video.clientHeight||video.videoHeight||0)/Math.max(vp.zoom||1,1); const extraX=Math.max(0,(baseW*vp.zoom-stage.clientWidth)/2); const extraY=Math.max(0,(baseH*vp.zoom-stage.clientHeight)/2); vp.panX=Math.max(-extraX, Math.min(extraX, vp.panX||0)); vp.panY=Math.max(-extraY, Math.min(extraY, vp.panY||0)); }
function adjustVideoZoom(mult){ const vp=state.videoPlayer; if(!vp) return; vp.zoom=Math.max(1,Math.min(8,vp.zoom*mult)); clampVideoPan(); applyVideoTransform(); }
function resetVideoViewport(){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp) return; vp.zoom=1; vp.panX=0; vp.panY=0; if(video) video.style.transform='none'; requestAnimationFrame(()=>applyVideoTransform()); }
function rotateVideoPreview(dir){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp||!video) return; vp.rotation = (((vp.rotation||0) + (dir>0?90:-90)) % 360 + 360) % 360; vp.panX = 0; vp.panY = 0; requestAnimationFrame(()=>applyVideoTransform()); }
function videoWheelZoom(e){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp||!video) return; e.preventDefault(); const rect=video.getBoundingClientRect(); const px=e.clientX-rect.left-rect.width/2; const py=e.clientY-rect.top-rect.height/2; const prev=vp.zoom; const next=Math.max(1,Math.min(8, prev * (e.deltaY<0 ? 1.1 : 1/1.1))); const ratio=next/prev; vp.panX = px - (px - vp.panX) * ratio; vp.panY = py - (py - vp.panY) * ratio; vp.zoom=next; clampVideoPan(); applyVideoTransform(); }
function startVideoPan(e){ const vp=state.videoPlayer; if(!vp||vp.zoom<=1) return; vp.dragStart={x:e.clientX,y:e.clientY,panX:vp.panX,panY:vp.panY}; qs('#videoStage')?.classList.add('is-dragging'); const move=(ev)=>{ if(!state.videoPlayer?.dragStart) return; vp.panX=vp.dragStart.panX+(ev.clientX-vp.dragStart.x); vp.panY=vp.dragStart.panY+(ev.clientY-vp.dragStart.y); clampVideoPan(); applyVideoTransform(); }; const up=()=>{ if(state.videoPlayer) state.videoPlayer.dragStart=null; qs('#videoStage')?.classList.remove('is-dragging'); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); }
async function saveCurrentVideoFrame(){ const vp=state.videoPlayer, video=qs('#videoPlayerEl'); if(!vp||!video||!video.videoWidth||!video.videoHeight) throw new Error(t('videoFrameSaveFailed')); const canvas=document.createElement('canvas'); canvas.width=video.videoWidth; canvas.height=video.videoHeight; canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height); const blob=await new Promise((resolve,reject)=>canvas.toBlob((b)=>b?resolve(b):reject(new Error('blob failed')),'image/png')); const tc=formatTimecode(video.currentTime||0); const stem=String(vp.originalName||'video').replace(/\.[^.]+$/, ''); const filename=`${stem}_frame_${tc.replace(/[.:]/g,'-')}.png`; const note = state.language==='uk' ? `Кадр з відео: ${vp.originalName||'video'} | Таймкод: ${tc}` : (state.language==='en' ? `Frame from video: ${vp.originalName||'video'} | Timecode: ${tc}` : `Кадр из видео: ${vp.originalName||'video'} | Таймкод: ${tc}`); const form=new FormData(); form.append('image', blob, filename); form.append('filename', filename); form.append('note', note); const entry = await api(`/api/project/attachment/${vp.attachmentId}/save-frame`, {method:'POST', body:form}); vp.shots=[...normalizeVideoShots(vp.shots),{time:Number(video.currentTime||0), label:tc, entryId: entry && entry.id ? Number(entry.id) : null}]; persistVideoShots(); await loadEntries(); renderVideoShotLog(); pushStatus(t('videoFrameSaved')); return entry; }
function toggleVideoMetaDetails(){ const vp=state.videoPlayer; if(!vp) return; vp.detailsOpen=!vp.detailsOpen; qs('#videoMetaDetails')?.classList.toggle('hidden', !vp.detailsOpen); updateVideoPlayerLabels(); }
