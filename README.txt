Для быстрой проверки 

 я делал через MongoDB, так что должна быть открыта и запущена 
 если надо то можно проверть что все равботает Win+R -> services.msc -> MongoDB Server -> статус "Выполняется".

cmd в папке проекта и выполнить:

 npm install
 node app.js

Сервер поднимется на http://localhost:3000



Проверка маршрутов (работает как швейцарские часы)

Создать заказ:
  curl -X POST http://localhost:3000/order -H "Content-Type: application/json" -d "{\"name\":\"Заказ №1\"}"

Список заказов (в браузере):
  http://localhost:3000/orders

Один заказ (подставь свой id):
  http://localhost:3000/order/id заказа

Несуществующий id 404:
  http://localhost:3000/order/000000000000000000000000

Пустой POST  400:
  curl -X POST http://localhost:3000/order -H "Content-Type: application/json" -d "{}"

Изменить имя  204 (пустой ответ):
  curl -X PUT http://localhost:3000/order/ID_ЗАКАЗА -H "Content-Type: application/json" -d "{\"name\":\"Новое имя\"}"

Удалить заказ:
  curl -X DELETE http://localhost:3000/order/ID_ЗАКАЗА
