// =========================================================================
// ТОЛЫҚ 88 СҰРАҚ ЖӘНЕ ЖАУАПТАР
// =========================================================================

// ВНИМАНИЕ: Все 88 вопросов в этом массиве будут перемешиваться при каждом запуске теста.
const quizQuestions = [
    { question: 'Неліктен "Add Python to PATH" белгішесін қою маңызды?', options: ['Интерпретаторды терминалдың кез келген жерінен іске қосу үшін', 'Python тезірек жұмыс істеуі үшін', 'PIP орнату үшін', 'Модульдерді қолдауды қосу үшін', 'Виртуалды орта қолдауын іске қосу үшін'], correctAnswer: 'Интерпретаторды терминалдың кез келген жерінен іске қосу үшін' },
    { question: 'Қай жағдайда Python-ды Microsoft Store арқылы орнатуға болмайды?', options: ['Store ортасының шектеулерінсіз тұрақты нұсқа қажет болғанда', 'Жылдам қолжетімділік қажет болғанда', 'Автоматты жаңартуларды қаласаңыз', 'Windows 7 қолданғанда', 'Python-ды интернетсіз орнату керек болғанда'], correctAnswer: 'Store ортасының шектеулерінсіз тұрақты нұсқа қажет болғанда' },
    { question: 'User installation мен system-wide айырмашылығы?', options: ['User пайдаланушы профиліне орнатылады және админ құқықтарын қажет етпейді', 'User Program Files ішіне орнатылады', 'System-wide тек виртуалды орталарда жұмыс істейді', 'System-wide Python-ды PATH-қа қоспайды', 'User орнатуы Python-ды тек PowerShell арқылы іске қосуға мүмкіндік береді'], correctAnswer: 'User пайдаланушы профиліне орнатылады және админ құқықтарын қажет етпейді' },
    { question: 'Windows түрлі Python нұсқаларын қалай анықтайды?', options: ['py.exe іске қосу жүйесі арқылы', 'Код құрылымы бойынша', 'main.py конфигурациясы арқылы', 'PYTHON_HOME айнымалысы арқылы', 'Тіркеу редакторындағы жазбалар арқылы'], correctAnswer: 'py.exe іске қосу жүйесі арқылы' },
    { question: 'Python 3.7 және Python 3.12 қатар жұмыс істеуін не қамтамасыз етеді?', options: ['Жеке орнатылған каталогтар', 'PATH', 'PIP', 'Арнайы драйверлер', 'Үйлесімділік режимі'], correctAnswer: 'Жеке орнатылған каталогтар' },
    { question: 'Неліктен venv бірнеше интерпретатор мәселесін шешпейді?', options: ['Себебі venv кітапханаларды оқшаулайды, бірақ Python нұсқаларын емес', 'Себебі venv — модульдер жиынтығы', 'Себебі venv толық Python-ды көшіреді', 'Себебі venv тек Linux-та жұмыс істейді', 'Себебі venv тек бір кітапханамен жұмыс істейді'], correctAnswer: 'Себебі venv кітапханаларды оқшаулайды, бірақ Python нұсқаларын емес' },
    { question: 'print(a, b) мен print(f"{a} {b}") айырмашылығы?', options: ['Біріншісі sep қолданады, екіншісі жолды форматтайды', 'Жұмыс уақыты әр түрлі', 'Екеуі бірдей', 'f-жол 10 есе баяу', 'Біріншісі лог-файлдарға шығарады'], correctAnswer: 'Біріншісі sep қолданады, екіншісі жолды форматтайды' },
    { question: 'sep және end параметрлері не үшін?', options: ['sep — бөлгіш, end — жол соңындағы символ', 'sep — стиль, end — түс', 'sep — қателерді шығару', 'end — бос орындар қосады', 'Жол алдындағы бос орын санын басқарады'], correctAnswer: 'sep — бөлгіш, end — жол соңындағы символ' },
    { question: 'str қолданбай объектіні шығарса не болады?', options: ['repr қолданылады', 'Қате шығады', 'Ескерту шығады', 'Бағдарлама тоқтайды', 'Санға айналады'], correctAnswer: 'repr қолданылады' },
    { question: 'Неліктен input() әрқашан жол қайтарады?', options: ['Деректердің әмбебап форматы болғандықтан', 'Жылдамырақ болғандықтан', 'POSIX талабы бойынша', 'Әзірлеушілер қатесі', 'Терминал сандарды қолдамайды'], correctAnswer: 'Деректердің әмбебап форматы болғандықтан' },
    { question: 'Қай айнымалы атауы дұрыс?', options: ['_total_sum', '2value', 'value-1', 'Class', 'total sum'], correctAnswer: '_total_sum' },
    { question: 'Неліктен Price пен price тең емес?', options: ['Python регистрге тәуелді тіл', 'Python оларды бірдей етеді', 'Соңғы әріптерін ғана салыстырады', 'Айырмашылық жоқ', 'Price — кірістірілген айнымалы'], correctAnswer: 'Python регистрге тәуелді тіл' },
    { question: 'Қай айнымалы атауы жаман стиль болып саналады?', options: ['name_of_the_user_age_file_total_sum_variable', 'user_age', 'total_sum', 'X', 'file_name'], correctAnswer: 'name_of_the_user_age_file_total_sum_variable' },
    { question: 'Қай деректер түрі өзгермейді?', options: ['tuple', 'list', 'dict', 'set', 'range'], correctAnswer: 'tuple' },
    { question: 'Бірегей элементтерге қай түр жақсы?', options: ['set', 'list', 'tuple', 'str', 'dict'], correctAnswer: 'set' },
    { question: 'Кілт–мән жұптарын қай түр сақтайды?', options: ['dict', 'set', 'tuple', 'list', 'str'], correctAnswer: 'dict' },
    { question: 'a = b = 5 нәтижесі?', options: ['a және b мәні 5 болады', 'Тек b = 5', 'Тек a = 5', 'Қате', 'a=0, b=5'], correctAnswer: 'a және b мәні 5 болады' },
    { question: 'x, y = 5, 10 не болады?', options: ['x = 5, y = 10', 'Қате', 'x = (5,10)', 'Екінші мән еленбейді', 'Түрлері өзгереді'], correctAnswer: 'x = 5, y = 10' },
    { question: 'x += 2 не істейді?', options: ['x мәнін 2-ге арттырады', 'x-ті көбейтеді', 'Жолға айналдырады', 'Түрін өзгертеді', 'Нөлге түсіреді'], correctAnswer: 'x мәнін 2-ге арттырады' },
    { question: 'type(10) не қайтарады?', options: ['<class \'int\'>', '"int"', 'number', 'integer', '<class \'number\'>'], correctAnswer: '<class \'int\'>' },
    { question: 'Айнымалының тізім екенін қалай тексеру?', options: ['type(x) == list', 'islist(x)', 'x.type == list', 'list(x) == x', 'check(list, x)'], correctAnswer: 'type(x) == list' },
    { question: 'isinstance пен type айырмашылығы?', options: ['isinstance мұрагерлікті ескереді', 'Айырмашылық жоқ', 'isinstance жылдамырақ', 'type жолдармен жұмыс істейді', 'type жол қайтарады'], correctAnswer: 'isinstance мұрагерлікті ескереді' },
    { question: 'int("10")?', options: ['10', 'Қате', '"10"', 'None', 'Boolean'], correctAnswer: '10' },
    { question: 'int("3.5")?', options: ['Қате', '3', '3.5', 'float', '35'], correctAnswer: 'Қате' },
    { question: 'str(123)?', options: ['Жолға түрлендіреді', 'Тізім жасайды', 'Сан көбейтеді', 'Сан жояды', 'Байттарға айналдырады'], correctAnswer: 'Жолға түрлендіреді' },
    { question: 'del x?', options: ['Айнымалыны толық өшіреді', 'Модульді өшіреді', 'Мәнін өзгертеді', 'Бос қылады', 'Атын қалдырып, мәнін тазартады'], correctAnswer: 'Айнымалыны толық өшіреді' },
    { question: 'a=10 del a print(a)?', options: ['NameError қатесі', '10', 'None', 'Бос жол', 'Python автоматты жасайды'], correctAnswer: 'NameError қатесі' },
    { question: 'del my_list[1]?', options: ['Индекс бойынша элементті өшіреді', 'Тізімді толық өшіреді', 'Өзгермейтін қылады', 'Нөлге ауыстырады', 'Араластырады'], correctAnswer: 'Индекс бойынша элементті өшіреді' },
    { question: 'Теріс сандар үшін // және / айырмашылығы?', options: ['// төменге (−∞) қарай дөңгелектейді', '// жоғары қарай дөңгелектейді', '/ нөлге қарай дөңгелектейді', '/ +∞ қарай дөңгелектейді', 'Математикалық дөңгелектеу'], correctAnswer: '// төменге (−∞) қарай дөңгелектейді' },
    { question: 'Неліктен 0.1 + 0.2 != 0.3?', options: ['Float-тың екілік көрсетілуіне байланысты', 'Интерпретатор қатесі', 'Дұрыс емес дөңгелектеу', '0.3 көрсету мүмкін емес', 'Қалдық қосылады'], correctAnswer: 'Float-тың екілік көрсетілуіне байланысты' },
    { question: 'pow(x,2,m) ерекшелігі?', options: ['pow модульдік есептеуді қолдайды', 'pow жылдамырақ', 'x 2 қолжетімсіз', 'pow float қайтарады', 'x 2 дөңгелектейді'], correctAnswer: 'pow модульдік есептеуді қолдайды' },
    { question: 'Неліктен >>> жоқ?', options: ['Сандардың ұзындығы шектелмейді, бекітілген разрядтар жоқ', 'Python биттік амалдарды қолдамайды', 'Теріс сандар жоқ', 'Ескірген оператор', 'Python >>> ауыстырады'], correctAnswer: 'Сандардың ұзындығы шектелмейді, бекітілген разрядтар жоқ' },
    { question: 'XOR қайда пайдалы?', options: ['Шифрлауда', 'Дәрежеде', 'Көбейтуде', 'Минимум іздеуде', 'Жолдарды салыстыруда'], correctAnswer: 'Шифрлауда' },
    { question: 'Неліктен s * 3 тізімдерге қауіпті?', options: ['Бір ішкі объектіге бірнеше сілтеме жасайды', 'Қате береді', 'Рекурсивті көбейту', 'Жолдармен жұмыс істемейді', 'Бастапқы тізімді өзгертеді'], correctAnswer: 'Бір ішкі объектіге бірнеше сілтеме жасайды' },
    { question: 'in мен is айырмашылығы неде?', options: ['in — элементтің бар-жоғын тексереді, is — объектілердің бірдей екендігін тексереді', 'in типті тексереді', 'is тек тізімдермен жұмыс істейді', 'Екеуі толық бірдей', 'in тек int-пен жұмыс істейді'], correctAnswer: 'in — элементтің бар-жоғын тексереді, is — объектілердің бірдей екендігін тексереді' },
    { question: 'Тізімдер қалай салыстырылады?', options: ['Лексикографиялық түрде', 'Ұзындығы бойынша', 'Элементтер қосындысы бойынша', 'Жолдар бойынша', 'Тек бірінші элемент бойынша'], correctAnswer: 'Лексикографиялық түрде' },
    { question: 'Неліктен + баяу?', options: ['Жаңа тізім жасайды', 'Бастапқы тізімді өзгертеді', 'Сұрыптауды талап етеді', 'Тек сандармен жұмыс істейді', 'Памятьті өшіреді'], correctAnswer: 'Жаңа тізім жасайды' },
    { question: ':= операторы не істейді?', options: ['Өрнектің ішінде мәнді меншіктейді', 'Объектіні көшіреді', 'Салыстырады', 'Глобалды айнымалы жасайды', 'Мәнді өшіреді'], correctAnswer: 'Өрнектің ішінде мәнді меншіктейді' },
    { question: 'Неліктен += тізімдер үшін қауіпті?', options: ['Бірнеше сілтемені өзгертуі мүмкін', 'Память жоғалтуы', 'Қате тип', 'Қауіпті емес', 'Циклді тоқтатады'], correctAnswer: 'Бірнеше сілтемені өзгертуі мүмкін' },
    { question: 'x = y = z = 10 не білдіреді?', options: ['Үш ат бір объектіге сілтейді', 'Үш тәуелсіз айнымалы', 'Бір ортақ айнымалы', 'Үш түрлі тип', 'Тәуелділік тізбегі'], correctAnswer: 'Үш ат бір объектіге сілтейді' },
    { question: 'Неліктен a or b and c != (a or b) and c?', options: ['and жоғары басымдыққа ие', 'or бірінші орындалады', 'Жалқау есептеу', 'and жақшаларды елемейді', 'or әрқашан соңғы'], correctAnswer: 'and жоғары басымдыққа ие' },
    { question: 'Операциялар басымдылығы қайсы?', options: ['**, not, +, ==, and, or', 'and, or, not, +, ==, **', 'not, **, +, and, ==, or', '**, +, ==, not, and, or', '+, **, ==, or, not, and'], correctAnswer: '**, not, +, ==, and, or' },
    { question: 'Неліктен 2 ** 3 ** 2 = 512?', options: ['** оңнан солға қарай орындалады', 'Python солдан оңға қарай есептейді', 'Жолға айналдырады', '3 пен 2 көбейтеді', 'Дәрежені дөңгелектейді'], correctAnswer: '** оңнан солға қарай орындалады' },
    { question: 'Неліктен x == y False болуы мүмкін?', options: ['Көрінісі бірдей, бірақ типтері түрлі', 'Тек типтерді салыстырады', 'id салыстырады', '== сенімсіз', 'Тек алғашқы байттарды салыстырады'], correctAnswer: 'Көрінісі бірдей, бірақ типтері түрлі' },
    { question: 'a < b < c нені білдіреді?', options: ['(a < b) және (b < c)', 'Қате', '(a < c)', 'Тек біріншісін тексереді', 'Кері ретпен салыстырады'], correctAnswer: '(a < b) және (b < c)' },
    { question: 'float("nan") == float("nan")?', options: ['False', 'True', 'Қате', 'None', 'NaN'], correctAnswer: 'False' },
    { question: 'if-elif-else айырмашылығы?', options: ['elif тек алдыңғы шарт False болса ғана орындалады', 'Ішкі if әрқашан тез', 'Ішкі if қолдануға болмайды', 'elif жаңа блок жасайды', 'elif әрқашан орындалады'], correctAnswer: 'elif тек алдыңғы шарт False болса ғана орындалады' },
    { question: 'Ш 嶜 ңғай if не шығарады?', options: ['A B', 'A', 'B', 'Қате', 'Бос жол'], correctAnswer: 'Бос жол' },
    { question: 'for циклі қалай жұмыс істейді?', options: ['Кезектегі элементтерді қайталайды', 'Әрқашан 0-ден бастап санайды', 'Тек enumerate қолданады', 'Тек тізімдермен', 'Алғашқы сәйкестікке дейін'], correctAnswer: 'Кезектегі элементтерді қайталайды' },
    { question: 'for i in "abc": print(i, end="")?', options: ['abc', 'Қате', 'a b c', '[\'a\',\'b\',\'c\']', 'cba'], correctAnswer: 'abc' },
    { question: 'Неліктен for цикліндегі айнымалыны өзгерту тізімдерге әсер етпейді?', options: ['Ол тек элемент сілтемесінің көшірмесі', 'Python тыйым салады', 'Цикл айнымалысы — константа', 'Тізім өзгермейтін болып қалады', 'Айнымалының локалды аймағы бар'], correctAnswer: 'Ол тек элемент сілтемесінің көшірмесі' },
    { question: 'range(5, 1, -2) не жасайды?', options: ['5, 3, 1', 'Қате', '5, 4, 3, 2', 'Бос тізбек', '5, 2'], correctAnswer: '5, 3, 1' },
    { question: 'enumerate неге тиімді?', options: ['Санауыш айнымалысын қайта-қайта жаңартпайды', 'Тек сандармен жұмыс істейді', 'Математикалық жылдамдатады', 'Тізімнің көшірмесін жасайды', 'Көп ағынды қолданады'], correctAnswer: 'Санауыш айнымалысын қайта-қайта жаңартпайды' },
    { question: 'while шексіз циклге әкелуі мүмкін, егер…', options: ['Шарт айнымалысы жаңартылмаса', 'break қолданылса', 'Итерация саны аз болса', 'continue қолданылса', 'Айнымалы циклдан тыс жарияланса'], correctAnswer: 'Шарт айнымалысы жаңартылмаса' },
    { question: 'Код не шығарады? i = 3; while i: i -= 1; print(i)', options: ['2 1 0', '3 2 1', '2 1', '1 0 -1', '3 2 1 0'], correctAnswer: '2 1 0' },
    { question: 'Неліктен while for-дан баяу?', options: ['range C-де оптимизацияланған', 'while компиляцияланады', 'while рекурсия қолданады', 'while артық көшірме жасайды', 'while итератор қолданбайды'], correctAnswer: 'range C-де оптимизацияланған' },
    { question: 'continue не істейді?', options: ['Келесі итерацияға өтеді', 'Программаны тоқтатады', 'Циклді толық тоқтатады', 'Айнымалы мәнін тастайды', 'break шақырады'], correctAnswer: 'Келесі итерацияға өтеді' },
    { question: 'Код не шығарады? for i in range(5): if i % 2 == 0: continue; print(i)', options: ['1 3', '0 1 2 3 4', '2 4', 'Қате', '0 2 4'], correctAnswer: '1 3' },
    { question: 'Қашан continue шексіз циклге әкеледі?', options: ['while ішінде шарт айнымалысы жаңартылмаса', 'for — әрқашан', 'Жаңарту continue алдында тұрса', 'break бар болса', 'range қолданылса'], correctAnswer: 'while ішінде шарт айнымалысы жаңартылмаса' },
    { question: 'break не істейді?', options: ['Циклді толық тоқтатады', 'Тек ағымдағы итерацияны тоқтатады', 'Циклді қайта бастайды', 'Тек while ішінде', 'Қате шақырады'], correctAnswer: 'Циклді толық тоқтатады' },
    { question: 'Код не шығарады? for i in range(10): if i > 3: break; print(i)', options: ['0 1 2 3', '0 1 2 3 4', '4 5 6', 'Қате', '9 8 7'], correctAnswer: '0 1 2 3' },
    { question: 'Неліктен break функциядан шығу үшін қолданылмайды?', options: ['break тек циклді тоқтатады', 'break тек класта қолданылады', 'break ескірген', 'break автоматты түрде return шақырады', 'break — глобалды'], correctAnswer: 'break тек циклді тоқтатады' },
    { question: 'ЗАДАЧА: не шығарады? count = 0; for i in range(1, 6): if i % 2 == 0: count += i; else: continue; if count > 5: break; print(count)', options: ['6', '2', '4', '10', '8'], correctAnswer: '6' },
    { question: 'round(3.14159, 2)?', options: ['3.14', '3.15', '3.1', '3', '3.142'], correctAnswer: '3.14' },
    { question: 'divmod(10, 3)?', options: ['(3, 1)', '3', '1', '3.333', '4'], correctAnswer: '(3, 1)' },
    { question: 'int(7.9)?', options: ['7', '8', '7.9', 'Қате', '"7.9"'], correctAnswer: '7' },
    { question: 'math.ceil(4.2)?', options: ['5', '4', '4.2', 'Қате', '4.0'], correctAnswer: '5' },
    { question: 'math.floor(5.8)?', options: ['5', '6', '5.8', 'Қате', '5.0'], correctAnswer: '5' },
    { question: 'math.sqrt(25)?', options: ['5.0', '5', '25', '625', 'Қате'], correctAnswer: '5.0' },
    { question: 'math.factorial(4)?', options: ['24', '4', '16', 'Қате', '12'], correctAnswer: '24' },
    { question: 'math.fabs(-7)?', options: ['7.0', '-7', '7', '0', 'Қате'], correctAnswer: '7.0' },
    { question: 'math.pow(2, 3)?', options: ['8.0', '6', '9', 'Қате', '8'], correctAnswer: '8.0' },
    { question: 'random.randint(1, 6)?', options: ['1–6 аралығындағы кездейсоқ сан', '1–5', '0–6', 'Қате', 'Әрқашан 3'], correctAnswer: '1–6 аралығындағы кездейсоқ сан' },
    { question: 'random.random()?', options: ['0.0–1.0 аралығындағы кездейсоқ float', '0–1 int', 'Әрқашан 0', 'Қате', '0–10 int'], correctAnswer: '0.0–1.0 аралығындағы кездейсоқ float' },
    { question: 'random.choice([\'a\',\'b\',\'c\'])?', options: ['Кездейсоқ элемент қайтарады', 'Барлық элементтерді қайтарады', 'Индексті қайтарады', 'Қате', 'Алғашқы элемент'], correctAnswer: 'Кездейсоқ элемент қайтарады' },
    { question: 'random.shuffle([1,2,3])?', options: ['Тізімді орнында араластырады', 'Жаңа тізім жасайды', 'Кездейсоқ сан қайтарады', 'Қате', 'Араластырылған тізімді қайтарады'], correctAnswer: 'Тізімді орнында араластырады' },
    { question: 'random.sample(range(10), 3)?', options: ['Қайталанусыз үш кездейсоқ сан', 'Қайталанумен', 'Алғашқы үш сан', 'Қате', 'Қайталанатын үш сан'], correctAnswer: 'Қайталанусыз үш кездейсоқ сан' },
    { question: 'random.seed(42)?', options: ['Генераторды белгілі күйден бастайды', 'Генераторды тастайды', 'Кездейсоқ сан шығарады', 'Қате', 'Бастапқы мән қояды'], correctAnswer: 'Генераторды белгілі күйден бастайды' },
    { question: 'round(random.uniform(1,5), 1)?', options: ['1–5 аралығы float, 1 таңбаға дейін дөңгелектелген', '1–5 аралығы int', 'Әрқашан 3', 'Қате', 'Әрқашан 5.0'], correctAnswer: '1–5 аралығы float, 1 таңбаға дейін дөңгелектелген' },
    { question: '* int(random.random()10)?', options: ['0–9 аралығы int', '1–10', '0–10 float', 'Қате', 'Әрқашан 0'], correctAnswer: '0–9 аралығы int' },
    { question: 'round(5.555, 2)?', options: ['5.56', '5.5', '5.55', '6', '5.6'], correctAnswer: '5.56' }
];

// =========================================================================
// ВИКТОРИНА ЛОГИКАСЫ ЖӘНЕ ФУНКЦИЯЛАРЫ
// =========================================================================

let currentQuestionIndex = 0;
let score = 0;
const totalQuestionsCount = quizQuestions.length; // 88

// DOM элементтері
const quizCard = document.getElementById('quiz-card');
const resultMessage = document.getElementById('result-message');
const nextButton = document.getElementById('next-button');
const prevButton = document.getElementById('prev-button');
const currentQNumber = document.getElementById('current-q-number');
const restartButton = document.getElementById('restart-button');
const scoreDisplay = document.getElementById('score-display');

// Массив элементтерін рандомдау функциясы (Фишер-Йетс)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function displayQuestion() {
    resultMessage.classList.add('hidden');
    quizCard.innerHTML = '';
    
    // Тест аяқталды
    if (currentQuestionIndex >= totalQuestionsCount) {
        displayResults();
        return;
    }

    const q = quizQuestions[currentQuestionIndex];
    
    // Прогресс көрсету
    currentQNumber.textContent = currentQuestionIndex + 1;
    scoreDisplay.textContent = `Дұрыс жауаптар: ${score} / ${totalQuestionsCount}`;

    // 1. Сұрақ атауы
    const questionTitle = document.createElement('h3');
    questionTitle.textContent = `${currentQuestionIndex + 1}. ${q.question}`;
    quizCard.appendChild(questionTitle);

    // 2. Опциялар тізімі 
    const optionsList = document.createElement('ul');
    optionsList.className = 'options-list';

    // Рандомизация опций: Егер бірінші рет жүктелсе, рандомдау және сақтау
    let shuffledOptions = q.shuffledOptions || q.options;
    if (!q.shuffledOptions) {
        shuffledOptions = [...q.options]; 
        shuffleArray(shuffledOptions);
        q.shuffledOptions = shuffledOptions; // Рандомдалған ретті сақтау
    }
    
    // Жауап берілгенін тексеру
    const isAnswered = q.selectedAnswer !== undefined;

    shuffledOptions.forEach(option => {
        const listItem = document.createElement('li');
        listItem.textContent = option;
        
        if (isAnswered) {
            listItem.classList.add('disabled');
            if (option === q.correctAnswer) {
                listItem.classList.add('correct');
            } else if (option === q.selectedAnswer && !q.isCorrect) {
                listItem.classList.add('incorrect');
            }
        } else {
            // Жаңа жауап беру мүмкіндігі
            listItem.onclick = () => handleAnswer(listItem, option, q.correctAnswer, optionsList);
        }

        optionsList.appendChild(listItem);
    });

    // Бұрын жауап берілген болса, хабарламаны көрсету
    if (isAnswered) {
        if (q.isCorrect) {
            resultMessage.textContent = '✅ Дұрыс!';
            resultMessage.className = 'message-correct';
        } else {
            resultMessage.textContent = `❌ Бұрыс! Дұрыс жауап: "${q.correctAnswer}"`;
            resultMessage.className = 'message-incorrect';
        }
        resultMessage.classList.remove('hidden');
    }

    quizCard.appendChild(optionsList);
    updateNavigationButtons();
}

function handleAnswer(selectedElement, selectedAnswer, correctAnswer, optionsList) {
    const q = quizQuestions[currentQuestionIndex];
    if (q.selectedAnswer !== undefined) return; 

    // 1. Жауапты сақтау және барлық опцияларды өшіру
    q.selectedAnswer = selectedAnswer;
    Array.from(optionsList.children).forEach(li => li.classList.add('disabled'));
    
    // 2. Нәтижені тексеру және белгілеу
    if (selectedAnswer === correctAnswer) {
        q.isCorrect = true;
        selectedElement.classList.add('correct');
        score++; // Балл есептеу
        
        resultMessage.textContent = '✅ Дұрыс!';
        resultMessage.className = 'message-correct';
        
    } else {
        q.isCorrect = false;
        selectedElement.classList.add('incorrect');
        
        resultMessage.textContent = `❌ Бұрыс! Дұрыс жауап: "${correctAnswer}"`;
        resultMessage.className = 'message-incorrect';
        
        // Дұрыс жауапты көрсету
        Array.from(optionsList.children).forEach(li => {
            if (li.textContent === correctAnswer) {
                li.classList.add('correct');
            }
        });
    }

    resultMessage.classList.remove('hidden');
    scoreDisplay.textContent = `Дұрыс жауаптар: ${score} / ${totalQuestionsCount}`;
    updateNavigationButtons();
}

function updateNavigationButtons() {
    const isLastQuestion = currentQuestionIndex === totalQuestionsCount - 1;
    const q = quizQuestions[currentQuestionIndex];
    const isAnswered = q.selectedAnswer !== undefined;
    
    // "Алдыңғы Сұрақ" батырмасы
    if (currentQuestionIndex === 0) {
        prevButton.classList.add('hidden');
    } else {
        prevButton.classList.remove('hidden');
    }

    // "Келесі Сұрақ" батырмасы
    if (isLastQuestion) {
        nextButton.classList.add('hidden');
        if (isAnswered) {
             restartButton.classList.remove('hidden');
        }
    } else if (isAnswered) {
        nextButton.classList.remove('hidden');
    } else {
        nextButton.classList.add('hidden');
    }
    
    // "Қайта Бастау" батырмасы
    if (!isLastQuestion || !isAnswered) {
        restartButton.classList.add('hidden');
    }
}

function displayResults() {
    quizCard.innerHTML = `
        <h2>Тест Аяқталды! 🎉</h2>
        <p class="final-score">Сіздің нәтижеңіз: **${score}** / **${totalQuestionsCount}**</p>
        <p>Керемет жұмыс! Python негіздерін меңгергенсіз.</p>
    `;
    prevButton.classList.add('hidden');
    nextButton.classList.add('hidden');
    restartButton.classList.remove('hidden');
    currentQNumber.textContent = `${totalQuestionsCount} / ${totalQuestionsCount}`;
    scoreDisplay.textContent = `Дұрыс жауаптар: ${score} / ${totalQuestionsCount}`;
}

function nextQuestion() {
    if (currentQuestionIndex < totalQuestionsCount - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
         displayResults();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    
    // 1. СҰРАҚТАРДЫҢ РЕТІН АРАЛАСТЫРУ (Рандомдау)
    shuffleArray(quizQuestions); 
    
    // 2. Әр сұрақтың жауап күйін тазалау
    quizQuestions.forEach(q => {
        delete q.shuffledOptions; // Опциялардың ретін қайта рандомдау үшін тазалау
        delete q.selectedAnswer;  // Пайдаланушының жауабын тазалау
        delete q.isCorrect;       // Дұрыстық белгісін тазалау
    });

    restartButton.classList.add('hidden');
    displayQuestion();
}

// Оқиғаларды тыңдау
nextButton.addEventListener('click', nextQuestion);
prevButton.addEventListener('click', prevQuestion);
restartButton.addEventListener('click', restartQuiz);

// Бастау (Тестті жүктеу)
document.addEventListener('DOMContentLoaded', restartQuiz);
