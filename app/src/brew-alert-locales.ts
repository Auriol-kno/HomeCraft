export const brewAlertLocales = `
Okno ekstrakcji|Extraction window|Вікно екстракції
Patrz na wagę: cel|Watch the scale. Target|Стежте за вагами. Ціль
Okno. Patrz na wagę|Watch the scale|Стежте за вагами
Zatrzymaj pompę|Stop the pump|Зупиніть помпу
Napój|Yield|Вихід напою
PUMP w dół|Lower the PUMP switch|Опустіть перемикач PUMP
Zatrzymaj ekstrakcję|Stop the extraction|Зупиніть екстракцію
Za długo!|Too long!|Занадто довго!
Zatrzymaj teraz. Następnym razem zmiel grubiej|Stop now. Grind coarser next time|Зупиніть зараз. Наступного разу змеліть грубіше
Za długo, zatrzymaj|Too long. Stop now|Занадто довго. Зупиніть
Za 10 s prasowanie|Press in 10 s|Натисніть через 10 с
Przygotuj dłonie na tłoku|Get ready to press the plunger|Підготуйтеся натиснути на поршень
Za dziesięć sekund prasowanie|Press in ten seconds|Натисніть через десять секунд
Prasuj teraz|Press now|Натисніть зараз
Powoli, ok. 30 s|Slowly, about 30 s|Повільно, близько 30 с
Zatrzymaj timer, gdy usłyszysz syk|Stop the timer when you hear a hiss|Зупиніть таймер, коли почуєте шипіння
Kawa gotowa|Coffee is ready|Кава готова
Powinno już spłynąć. Zdejmij dripper|It should have drained by now. Remove the dripper|Кава вже мала стекти. Зніміть пуровер
Kawa gotowa, zdejmij dripper|Coffee is ready. Remove the dripper|Кава готова. Зніміть пуровер
Spływa za długo|Drawdown is taking too long|Кава стікає надто довго
Następnym razem zmiel grubiej|Grind coarser next time|Наступного разу змеліть грубіше
Za długo|Too long|Занадто довго
Za 15 s tłok|Plunge in 15 s|Натисніть поршень через 15 с
Przygotuj się do wciskania|Get ready to plunge|Підготуйтеся натиснути на поршень
Za piętnaście sekund tłok|Plunge in fifteen seconds|Натисніть поршень через п’ятнадцять секунд
Wciśnij tłok|Press the plunger|Натисніть на поршень
Powoli i od razu przelej|Press slowly and decant immediately|Натискайте повільно й одразу перелийте
Przelej kawę|Decant the coffee|Перелийте каву
Nie zostawiaj jej na fusach|Pour it off the grounds|Перелийте напій, щоб відділити від гущі
Za chwilę zdejmij|Remove shortly|Незабаром зніміть
Gdy strumień zacznie jaśnieć|When the stream starts to lighten|Коли струмінь почне світлішати
Za chwilę zdejmij z płyty|Remove from the hob shortly|Незабаром зніміть із плити
Zdejmij z płyty|Remove from the hob|Зніміть із плити
Schłódź dół pod zimną wodą, stal długo trzyma ciepło|Cool the base under cold water. Steel retains heat|Охолодіть дно холодною водою. Сталь довго тримає тепло
Zdejmij z płyty i schłódź|Remove from the hob and cool|Зніміть із плити й охолодіть
Kawa zaczyna gorzknieć|The coffee is becoming bitter|Кава починає гірчити
Za długo, zdejmij|Too long. Remove it|Занадто довго. Зніміть із плити
Pianka rośnie|The foam is rising|Піна піднімається
Nie odchodź od kuchenki|Stay by the hob|Не відходьте від плити
Pianka rośnie, pilnuj|Watch the rising foam|Стежте за піною, вона піднімається
Zdejmij z ognia|Remove from heat|Зніміть з вогню
Zanim się zagotuje!|Before it boils!|До закипання!
POMINIĘTY ALERT|MISSED ALERT|ПРОПУЩЕНИЙ СИГНАЛ
Spóźnienie:|Delay:|Запізнення:
`.trim().split('\n').map(line => line.split('|') as [string, string, string]);
