// Translation keys are the demo's original English labels. Menu IDs, search
// filters, order data and user-entered text stay independent of the UI language.
const languageNames = {en:'English', 'zh-HK':'繁體中文', 'pt-BR':'Português'};
const savedLanguage = sessionStorage.getItem('keeta-language');
let language = Object.hasOwn(languageNames, savedLanguage) ? savedLanguage : 'en';
const labels = {
  'Region':['地區','Região'],
  'View order':['查看訂單','Ver pedido'],
  'Price':['價格','Preço'],
  'Hamburgers':['漢堡','Hambúrgueres'],
  'Snacks':['小食','Lanches'],
  'Coffee shop':['咖啡店','Cafeteria'],
  'English':['英文','Inglês'],
  'Language':['語言','Idioma'],
  'Region and language':['地區及語言','Região e idioma'],
  'KSA':['沙特阿拉伯','Arábia Saudita'],
  'Qatar':['卡塔爾','Catar'],
  'Doha':['多哈','Doha'],
  'Gathering picks':['聚餐精選','Sugestões para partilhar'],
  'Brazil':['巴西','Brasil'],
  'Hong Kong':['香港','Hong Kong'],
  'Riyadh':['利雅得','Riade'],
  'Sao Paulo':['聖保羅','São Paulo'],
  'Main navigation':['主選單','Navegação principal'],
  'Home':['首頁','Início'],
  'Profile':['個人檔案','Perfil'],
  'Show Profile':['查看個人檔案','Ver perfil'],
  'My orders':['我的訂單','Meus pedidos'],
  'Order updates':['訂單通知','Atualizações dos pedidos'],
  'Orders':['訂單','Pedidos'],
  'Cart':['購物車','Carrinho'],
  'Back':['返回','Voltar'],
  'Go back':['返回','Voltar'],
  'Close':['關閉','Fechar'],
  'Next':['下一步','Avançar'],
  'Done':['完成','Concluir'],
  'Cancel':['取消','Cancelar'],
  'Confirm':['確認','Confirmar'],
  'Save':['儲存','Salvar'],
  'Edit':['編輯','Editar'],
  'Share':['分享','Compartilhar'],
  'Favorite':['收藏','Favoritar'],
  'Invite':['邀請好友','Convidar'],
  'View More':['查看更多','Ver mais'],
  'View Less':['收起','Ver menos'],
  'Search':['搜尋','Buscar'],
  'All restaurants':['所有餐廳','Todos os restaurantes'],
  'Search restaurants and dishes':['搜尋餐廳及菜式','Buscar restaurantes e pratos'],
  'Clear search':['清除搜尋內容','Limpar busca'],
  'Clear recent searches':['清除搜尋紀錄','Limpar buscas recentes'],
  'Search suggestions':['搜尋建議','Sugestões de busca'],
  'Recent searched':['最近搜尋','Buscas recentes'],
  'History searched':['搜尋紀錄','Histórico'],
  'Popular searches':['熱門搜尋','Buscas em alta'],
  'Popular brands':['熱門品牌','Marcas em alta'],
  'Search for':['搜尋','Buscar por'],
  'Search category':['搜尋類別','Categoria da busca'],
  'No results found':['找不到相關結果','Nenhum resultado encontrado'],
  'No restaurants found':['找不到相關餐廳','Nenhum restaurante encontrado'],
  'No grocery results found':['找不到相關雜貨','Nenhum mercado encontrado'],
  'in Food':['在餐飲中搜尋','Em restaurantes'],
  'in Grocery':['在雜貨中搜尋','Em mercados'],
  'All':['全部','Tudo'],
  'Food':['餐飲','Restaurantes'],
  'Grocery':['雜貨','Mercados'],
  'Groceries':['雜貨','Produtos de mercado'],
  'Food categories':['美食分類','Categorias de comida'],
  'Sort by':['排序','Ordenar por'],
  'Recommended':['推薦','Recomendados'],
  'Rating':['評分','Avaliação'],
  'Ratings 4.0':['評分 4.0 或以上','Nota 4,0 ou mais'],
  'Delivery time':['送餐時間','Tempo de entrega'],
  'Under 30 min':['30 分鐘內','Até 30 min'],
  'New':['新店','Novos'],
  'Cuisines':['菜系','Culinárias'],
  'All cuisines':['所有菜系','Todas as culinárias'],
  'Meal vouchers':['餐飲優惠券','Cupons de refeição'],
  'All vouchers':['所有優惠券','Todos os cupons'],
  'Vouchers':['優惠券','Cupons'],
  'Coupons':['優惠券','Cupons'],
  'Koupon':['優惠券','Cupons'],
  'Super Saver':['超值優惠','Superofertas'],
  'Pizza':['薄餅','Pizza'],
  'Japanese':['日本菜','Japonesa'],
  'Japonesa':['日本菜','Japonesa'],
  'Chinese':['中菜','Chinesa'],
  'Brazilian':['巴西菜','Brasileira'],
  'Brasileira':['巴西菜','Brasileira'],
  'Indian':['印度菜','Indiana'],
  'Turkish':['土耳其菜','Turca'],
  'Italian':['意大利菜','Italiana'],
  'Grill':['燒烤','Grelhados'],
  'Rice':['飯類','Arroz'],
  'Ramen':['拉麵','Lámen'],
  'Chicken':['雞肉','Frango'],
  'Burgers':['漢堡','Hambúrgueres'],
  'Burger':['漢堡','Hambúrguer'],
  'Lanches':['輕食','Lanches'],
  'Dessert':['甜品','Sobremesa'],
  'Desserts':['甜品','Sobremesas'],
  'Sweets':['甜食','Doces'],
  'Coffee':['咖啡','Café'],
  'Cafeteria':['咖啡店','Cafeteria'],
  'Tea':['茶飲','Chás'],
  'Ice Cream':['雪糕','Sorvete'],
  'Healthy':['健康餐','Saudável'],
  'Saudável':['健康餐','Saudável'],
  'Steak':['牛扒','Bife'],
  'Cake':['蛋糕','Bolo'],
  'Chocolate':['朱古力','Chocolate'],
  'Noodles':['粉麵','Massas'],
  'Fries':['薯條','Batatas fritas'],
  'Cola':['可樂','Refrigerante de cola'],
  'Orange':['橙味汽水','Refrigerante de laranja'],
  'Curry':['咖喱','Curry'],
  'Brisket':['牛腩','Peito bovino'],
  'Soup':['湯','Sopa'],
  'Meal for one':['一人餐','Para uma pessoa'],
  'Meals':['套餐','Refeições'],
  'Salads':['沙律','Saladas'],
  'Sushi':['壽司','Sushi'],
  'Shawarma':['沙威瑪','Shawarma'],
  'Shakes':['奶昔','Milk-shakes'],
  'Shakshuka':['番茄燴蛋','Shakshuka'],
  'Shaved ice':['刨冰','Raspadinha'],
  'Kebab':['烤肉串','Kebab'],
  'Rice noodles':['米粉','Macarrão de arroz'],
  'Offers':['優惠','Ofertas'],
  'Offers for you':['為你精選的優惠','Ofertas para você'],
  'Gathering':['聚餐優惠','Para compartilhar'],
  'Gathering offers':['聚餐優惠','Ofertas para compartilhar'],
  'Flash friday':['星期五限時優惠','Sexta de ofertas'],
  'Starting from 4 pm':['下午 4 時開始','A partir das 16h'],
  'Daily offers':['每日優惠','Ofertas do dia'],
  'From':['低至','A partir de'],
  'Free':['免費','Grátis'],
  'Grátis':['免費','Grátis'],
  'Free delivery':['免運費','Entrega grátis'],
  'Free Delivery':['免運費','Entrega grátis'],
  'Trackable Delivery':['追蹤配送進度','Rastreie a entrega'],
  'On-time Promise':['準時送達承諾','Garantia de pontualidade'],
  'Delivery':['外送','Entrega'],
  'Pickup':['自取','Retirada'],
  'Pick up':['自取','Retirada'],
  'Delivery fee':['運費','Taxa de entrega'],
  'Delivery Fee':['運費','Taxa de entrega'],
  'Use it':['去使用','Usar'],
  'Claim':['領取','Resgatar'],
  'Claimed':['已領取','Resgatado'],
  'Claim Now':['立即領取','Resgatar agora'],
  'Best for Gathering':['聚餐精選','Para compartilhar'],
  'happy hour deal':['歡樂時光優惠','Oferta de happy hour'],
  'Happy hour deal':['歡樂時光優惠','Oferta de happy hour'],
  'Exclusive Experience':['專屬體驗','Experiência exclusiva'],
  'Best Experience':['精選體驗','Experiência especial'],
  'Weekend':['週末','Ofertas'],
  'Weekend Drops':['週末優惠','Ofertas do fim de semana'],
  'Drops':['優惠','do fim de semana'],
  'Weekend top picks':['週末精選','Destaques do fim de semana'],
  'Buy 1 get 1':['買一送一','Leve 2 e pague 1'],
  'buy 1 get 1':['買一送一','Leve 2 e pague 1'],
  'Save more with Club':['加入 Club 慳更多','Economize com o Club'],
  'Save more with Keeta Club':['加入 Keeta Club 慳更多','Economize com o Keeta Club'],
  'Save more with':['加入','Economize com o'],
  'Keeta Club active':['已啟用 Keeta Club','Keeta Club ativo'],
  'Join':['加入','Aderir'],
  'Join free':['免費加入','Entrar grátis'],
  'Join Keeta Club for free':['免費加入 Keeta Club','Entre grátis no Keeta Club'],
  'Member':['會員','Membro'],
  'Details':['詳情','Detalhes'],
  'Leave Club':['退出 Club','Sair do Club'],
  'Club removed':['已退出 Club','Você saiu do Club'],
  'Club prices applied':['已套用會員價','Preços do Club aplicados'],
  'Club prices apply to these dishes at Saffron & Skewers, including items already in your cart.':['以下 Saffron & Skewers 菜式可享會員價，購物車內的同款菜式亦適用。','Os preços do Club valem para estes pratos do Saffron & Skewers, inclusive os que já estão no carrinho.'],
  'Store photos':['餐廳相片','Fotos do restaurante'],
  'Store info':['餐廳資料','Informações'],
  'International, Indian':['環球菜、印度菜','Internacional, indiana'],
  'Indian, Grill':['印度菜、燒烤','Indiana, grelhados'],
  'Coffee, Tea':['咖啡、茶飲','Café, chás'],
  'Pizza, Italian':['薄餅、意大利菜','Pizza, italiana'],
  'Min.':['最低消費','Pedido mín.'],
  '"So delicious and fresh! "':['「新鮮又好味！」','“Delicioso e fresquinho!”'],
  '"Grilled over charcoal"':['「炭火燒烤」','“Grelhado na brasa”'],
  '"Made fresh to order"':['「即叫即製」','“Feito na hora”'],
  '"Freshly baked, served hot!"':['「新鮮出爐，熱辣辣！」','“Fresquinho e quentinho!”'],
  'Menu':['餐單','Cardápio'],
  'Menu categories':['餐單分類','Categorias do cardápio'],
  'Promo items':['優惠食品','Itens em promoção'],
  'Picks for you':['為你精選','Para você'],
  'Picked for you':['為你精選','Para você'],
  'Canteen Area For One':['一人餐','Refeições individuais'],
  'Full menu':['完整餐單','Cardápio completo'],
  'More items':['更多食品','Mais itens'],
  'Popular':['熱門','Popular'],
  'Signature pizzas':['招牌薄餅','Pizzas especiais'],
  '#1 Best seller':['人氣第一','Mais vendido'],
  'Customisable':['可自選配搭','Personalizável'],
  'Required':['必選','Obrigatório'],
  'Optional':['選填','Opcional'],
  'Ready':['已選','Selecionado'],
  'Select 1':['選擇 1 項','Escolha 1 opção'],
  'Select 2':['選擇 2 項','Escolha 2 opções'],
  'Select up to 10':['最多選擇 10 項','Escolha até 10 opções'],
  'Select 1 crust to continue':['請選擇 1 款餅底以繼續','Escolha 1 massa para continuar'],
  'Choose your fries':['選擇薯條','Escolha a batata'],
  'Choose your drink':['選擇飲品','Escolha a bebida'],
  'Special request':['特別要求','Pedido especial'],
  'Add a note for the restaurant':['輸入給餐廳的備註','Escreva uma observação para o restaurante'],
  'We will notify the restaurant of your request. If it cannot be fulfilled, the order cannot be cancelled or refunded.':['我們會將要求轉達餐廳。若餐廳未能配合，訂單仍不可取消或退款。','Vamos informar o restaurante. Se o pedido especial não puder ser atendido, não será possível cancelar o pedido nem receber reembolso.'],
  'Size':['尺寸','Tamanho'],
  'Small':['細','Pequena'],
  'Medium':['中','Média'],
  'Large':['大','Grande'],
  'Tall':['細杯','Pequeno'],
  'Grande':['中杯','Médio'],
  'Venti':['大杯','Grande'],
  'Options':['選項','Opções'],
  'Sauce':['醬汁','Molho'],
  'Garlic sauce':['蒜蓉醬','Molho de alho'],
  'Chilli sauce':['辣椒醬','Molho de pimenta'],
  'No sauce':['走醬','Sem molho'],
  'Mild':['微辣','Pouco picante'],
  'Spicy':['辣','Picante'],
  'Original':['原味','Original'],
  'No onions':['走洋葱','Sem cebola'],
  'No pickles':['走酸瓜','Sem picles'],
  'Regular salt':['正常鹽量','Sal normal'],
  'Less salt':['少鹽','Pouco sal'],
  'No salt':['走鹽','Sem sal'],
  'Add to cart':['加入購物車','Adicionar'],
  'Add item':['加購','Adicionar'],
  'Add items':['加購','Adicionar'],
  'Increase':['增加數量','Aumentar quantidade'],
  'Decrease':['減少數量','Diminuir quantidade'],
  'Clear cart':['清空購物車','Esvaziar carrinho'],
  'Clear store cart':['清空這間餐廳的購物車','Remover itens deste restaurante'],
  'Your cart is empty':['購物車暫時沒有商品','Seu carrinho está vazio'],
  'Cart is empty':['購物車暫時沒有商品','Seu carrinho está vazio'],
  'Anything else?':['還想加點甚麼？','Quer mais alguma coisa?'],
  'Include cutlery':['需要餐具','Incluir talheres'],
  'When unavailable':['如遇缺貨','Se faltar um item'],
  'Replace':['換其他商品','Substituir'],
  'Refund':['退款','Reembolsar'],
  'Note to restaurant':['給餐廳的備註','Observação para o restaurante'],
  'Check out':['結帳','Finalizar'],
  'Order total':['訂單總額','Total do pedido'],
  'Items fee':['商品金額','Subtotal dos itens'],
  'Item total':['商品總額','Total dos itens'],
  'Promotions':['優惠折扣','Promoções'],
  'Discount':['折扣','Desconto'],
  'Voucher':['優惠券','Cupom'],
  'Voucher pack':['優惠券套裝','Pacote de cupons'],
  'Voucher details':['優惠券詳情','Detalhes do cupom'],
  'Visa discount':['Visa 優惠','Desconto Visa'],
  'Club discount':['會員折扣','Desconto do Club'],
  'Club prices':['會員價','Preços do Club'],
  'Club fee':['會員費','Taxa do Club'],
  'Club discount details':['會員折扣詳情','Detalhes do desconto do Club'],
  'No voucher available now':['暫無可用優惠券','Nenhum cupom disponível'],
  'Best voucher applied!':['已套用最優惠的優惠券','Melhor cupom aplicado!'],
  'Best voucher applied':['已套用最優惠的優惠券','Melhor cupom aplicado'],
  'Applied':['已套用','Aplicado'],
  'Apply':['使用','Usar'],
  'Undo':['取消使用','Remover'],
  '5 coupons: 1 for now, 4 for later':['共 5 張：今單用 1 張，餘下 4 張留待下次','5 cupons: 1 agora e 4 para depois'],
  'Payment method':['付款方式','Forma de pagamento'],
  'Payment':['付款','Pagamento'],
  'Pay':['付款','Pagar'],
  'Address':['地址','Endereço'],
  'City':['城市','Cidade'],
  'Recipient and phone':['收件人及電話','Nome e telefone de quem recebe'],
  'Delivery instructions':['送餐指示','Instruções de entrega'],
  'Hand it to me':['親手交給我','Entregar em mãos'],
  'Add delivery instructions':['新增送餐指示','Adicionar instruções de entrega'],
  'Est.arrival':['預計送達','Previsão de entrega'],
  'Estimated arrival':['預計送達','Previsão de entrega'],
  'Estimated pickup':['預計自取時間','Previsão de retirada'],
  'Placing order…':['正在提交訂單…','Enviando pedido…'],
  'Items':['商品','Itens'],
  'item':['件','item'],
  'items':['件','itens'],
  'Saved':['已節省','Você economizou'],
  'In progress':['進行中','Em andamento'],
  'Picked up':['已自取','Retirado'],
  'Delivered':['已送達','Entregue'],
  'Order again':['再次下單','Pedir novamente'],
  'Track order':['追蹤訂單','Acompanhar pedido'],
  'Order details':['訂單詳情','Detalhes do pedido'],
  'Preparing your order':['餐廳正在準備餐點','Preparando seu pedido'],
  'Ready for pickup':['可以自取','Pronto para retirada'],
  'Courier heading to store':['外送員正前往餐廳','Entregador a caminho do restaurante'],
  'Delivering to you':['外送員正前往你的地址','Pedido a caminho'],
  'Order completed':['訂單已完成','Pedido concluído'],
  'Confirming order':['正在確認訂單','Confirmando pedido'],
  'Heading to restaurant':['前往餐廳','A caminho do restaurante'],
  'Heading to you':['送餐途中','A caminho do seu endereço'],
  'Order assistance':['訂單協助','Ajuda com o pedido'],
  'Edit address':['修改地址','Editar endereço'],
  'Send reminders':['催單','Enviar lembrete'],
  'Reminder sent':['已發送提醒','Lembrete enviado'],
  'Delivery code':['收餐碼','Código de entrega'],
  'Show this code when receiving your order.':['收到餐點時，請向外送員出示此收餐碼。','Mostre este código ao receber o pedido.'],
  'Center map':['置中地圖','Centralizar mapa'],
  'Next stage':['下一階段','Próxima etapa'],
  'Courier information':['外送員資料','Informações do entregador'],
  'Call courier':['致電外送員','Ligar para o entregador'],
  'Chat with courier':['聯絡外送員','Conversar com o entregador'],
  'Chat with restaurant':['聯絡餐廳','Conversar com o restaurante'],
  'View order items':['查看訂單商品','Ver itens do pedido'],
  'To Home':['送到家','Entrega em casa'],
  'Bill summary':['帳單摘要','Resumo da conta'],
  'Price summary':['費用明細','Detalhes do valor'],
  'Total paid':['實付總額','Total pago'],
  'Order No.':['訂單編號','Nº do pedido'],
  'Copy order number':['複製訂單編號','Copiar número do pedido'],
  'Order number copied':['已複製訂單編號','Número do pedido copiado'],
  'Order number':['訂單編號','Número do pedido'],
  'Order time':['下單時間','Hora do pedido'],
  'Payment time':['付款時間','Hora do pagamento'],
  'Expected time':['預計時間','Horário previsto'],
  'Order arrived':['訂單已','Pedido chegou'],
  'early!':['提早送達！','mais cedo!'],
  'Order':['訂單','Pedido'],
  'completed':['已完成','concluído'],
  'How was the food?':['餐點味道如何？','O que achou da comida?'],
  'Rate the store to help others':['評價餐廳，幫助其他用戶','Avalie o restaurante para ajudar outras pessoas'],
  'Common issues':['常見問題','Problemas comuns'],
  'Report Item Issue':['回報商品問題','Relatar problema com item'],
  'Issue recorded':['已記錄問題','Problema registrado'],
  'Others':['其他','Outro valor'],
  'Tip Hassan':['給 Hassan 小費','Dar gorjeta a Hassan'],
  'Tip confirmed':['已確認小費','Gorjeta confirmada'],
  'Report an item issue or contact your courier below the order summary.':['你可在訂單摘要下方回報商品問題或聯絡外送員。','Relate um problema com um item ou fale com o entregador abaixo do resumo do pedido.'],
  'Use Edit address or Send reminders below the map.':['你可在地圖下方修改地址或催單。','Use Editar endereço ou Enviar lembrete abaixo do mapa.'],
  'Address book':['地址簿','Endereços'],
  'My favorites':['我的收藏','Meus favoritos'],
  'Settings':['設定','Configurações'],
  'Scan':['掃描','Escanear'],
  'Customer service':['客戶服務','Atendimento'],
  'Wallet':['錢包','Carteira'],
  '9 Vouchers':['9 張優惠券','9 cupons'],
  'Refer & Earn 30% off':['邀請好友享 7 折','Indique e ganhe 30% de desconto'],
  'Rewards for friends too':['好友也可獲得獎賞','Seus amigos também ganham'],
  'Closed · Opens at 10:30 AM':['已休息 · 上午 10:30 開門','Fechado · Abre às 10h30'],
  'Latest offer':['最新優惠','Oferta atual']
};

const dishes = {
  'Prawn Skewers':['烤蝦串','Espetinhos de camarão'],
  'Grilled Salmon Skewers':['烤三文魚串','Espetinhos de salmão grelhado'],
  'Spiced Lentil Curry & Jeera Rice':['香料扁豆咖喱配孜然飯','Curry de lentilha com arroz de cominho'],
  'Butter Stuffed Paratha':['牛油印度夾餅','Paratha recheado com manteiga'],
  'Chicken Biryani':['印度香料雞飯','Biryani de frango'],
  'Chickpea Masala':['香料鷹嘴豆咖喱','Curry de grão-de-bico'],
  'Fanta Orange':['芬達橙味汽水','Fanta Laranja'],
  'Caffè Latte':['鮮奶咖啡','Café latte'],
  'Iced Green Tea & Lemonade':['冰凍檸檬綠茶','Chá verde gelado com limonada'],
  'Triple Pizza Deal':['三款薄餅套餐','Combo de 3 pizzas'],
  'Double Deal':['雙人薄餅套餐','Combo de 2 pizzas'],
  'Spicy Chicken Ranch':['辣雞肉牧場醬薄餅','Pizza de frango picante com molho ranch'],
  'Steakhouse Burger Meal Large Size + Apple Pie':['大份牛肉漢堡套餐配蘋果批','Combo grande Steakhouse com torta de maçã'],
  'Double Cheeseburger':['雙層芝士漢堡','Cheeseburger duplo'],
  'Spicy Chicken Burger':['辣雞漢堡','Hambúrguer de frango picante'],
  'BBQ Bacon Burger':['燒烤醬煙肉漢堡','Hambúrguer de bacon com barbecue'],
  'Classic Cheeseburger':['經典芝士漢堡','Cheeseburger clássico'],
  'Grilled Chicken Burger':['烤雞漢堡','Hambúrguer de frango grelhado'],
  'BBQ Beef Burger':['燒烤醬牛肉漢堡','Hambúrguer bovino com barbecue'],
  'BBQ Burger':['燒烤醬漢堡','Hambúrguer com barbecue'],
  'Cheeseburger':['芝士漢堡','Cheeseburger'],
  'French Fries':['薯條','Batata frita'],
  'Curly Fries':['扭扭薯條','Batata frita em espiral'],
  'Apple Pie':['蘋果批','Torta de maçã'],
  'Coca Cola':['可口可樂','Coca-Cola'],
  'Coca Cola Zero':['無糖可口可樂','Coca-Cola Zero'],
  'Sprite':['雪碧','Sprite'],
  'Coca Orange':['橙味汽水','Refrigerante de laranja'],
  'Potato Wedges':['薯角','Batata rústica'],
  'Orange Soda':['橙味汽水','Refrigerante de laranja'],
  'Strawberry Soda':['士多啤梨汽水','Refrigerante de morango'],
  'Small Water':['小瓶裝水','Água pequena'],
  'Mango Cooler':['芒果特飲','Refresco de manga'],
  'Strawberry Cooler':['士多啤梨特飲','Refresco de morango'],
  'Passion Fruit Cooler':['熱情果特飲','Refresco de maracujá'],
  'Caramel Milkshake':['焦糖奶昔','Milk-shake de caramelo'],
  'Chocolate Milkshake':['朱古力奶昔','Milk-shake de chocolate'],
  'Vanilla Milkshake':['雲呢拿奶昔','Milk-shake de baunilha'],
  'Strawberry Milkshake':['士多啤梨奶昔','Milk-shake de morango'],
  'Chicken Shawarma':['烤雞沙威瑪卷','Shawarma de frango'],
  'Beef Kebab':['烤牛肉串','Kebab de carne'],
  'Butter Paratha':['牛油印度薄餅','Paratha com manteiga'],
  'Creamy Pasta':['忌廉意粉','Massa ao molho cremoso'],
  'Stuffed Mushrooms':['焗釀蘑菇','Cogumelos recheados'],
  'Mushroom Bites':['香草釀蘑菇','Cogumelos com ervas'],
  'Mango Cake':['芒果蛋糕','Bolo de manga'],
  'Chocolate Cake':['朱古力蛋糕','Bolo de chocolate'],
  'Vanilla Ice Cream':['雲呢拿雪糕','Sorvete de baunilha'],
  'Rice Noodles':['米粉','Macarrão de arroz'],
  'Chilli Noodles':['辣椒炒麵','Macarrão com pimenta'],
  'Chicken Rice':['雞肉飯','Arroz com frango'],
  'Mango Shakes':['芒果奶昔','Milk-shake de manga'],
  'Mango Shake':['芒果奶昔','Milk-shake de manga'],
  'Pepperoni Pizza':['辣肉腸薄餅','Pizza de pepperoni'],
  'Margherita':['瑪格麗塔薄餅','Pizza marguerita'],
  'Garlic Bread':['蒜蓉包','Pão de alho'],
  'Penne Pink Sauce':['粉紅醬長通粉','Penne ao molho rosé'],
  'Pumpkin cold brew':['南瓜冷萃咖啡','Café gelado de abóbora'],
  'Arabic coffee':['阿拉伯咖啡','Café árabe'],
  'Lotus Cheese Cake':['Lotus 焦糖脆餅芝士蛋糕','Cheesecake de Lotus'],
  'Classic Luqaimat':['經典阿拉伯炸甜球','Luqaimat tradicional'],
  'Keeta Exclusive Combo':['Keeta 獨家套餐','Combo exclusivo Keeta'],
  'All English Wrap':['英式早餐卷','Wrap de café da manhã inglês'],
  'Fatia Café com chocolate meio amargo':['咖啡黑朱古力蛋糕切件','Fatia de bolo de café com chocolate meio amargo'],
  'Mini Brigadeiro':['迷你巴西朱古力球','Mini brigadeiro'],
  'Café da Manhã Clássico':['經典早餐','Café da manhã clássico'],
  'Iced Coffee':['凍咖啡','Café gelado'],
  'Feijoada individual Para 2 Pessoas (Embalagem Selada)':['巴西黑豆燉肉（兩人份，密封包裝）','Feijoada para 2 pessoas (embalagem lacrada)'],
  'Fanis Salad':['Fanis 沙律','Salada Fanis'],
  'Coxinhas recheadas':['巴西炸雞肉球','Coxinhas recheadas'],
  'Japanese Noodles':['日式麵條','Macarrão japonês'],
  'Healthy Salad':['健康沙律','Salada saudável'],
  'Spring Rolls':['春卷','Rolinhos primavera'],
  'Spicy Hot Pot':['麻辣火鍋','Hot pot picante'],
  'Coffee slice with dark chocolate':['咖啡黑朱古力蛋糕切件','Fatia de bolo de café com chocolate amargo'],
  'Classic Breakfast':['經典早餐','Café da manhã clássico'],
  'Individual Feijoada':['巴西黑豆燉肉（一人份）','Feijoada individual'],
  'Sour and Spicy Fish':['酸辣魚','Peixe agridoce e picante'],
  'Sour and Spicy Fish Rice Combo':['酸辣魚飯套餐','Combo de peixe picante com arroz'],
  'Sour and Spicy Fish Roti...':['酸辣魚配薄餅…','Peixe picante com roti…'],
  'Classic Pepperoni Pizza':['經典辣肉腸薄餅','Pizza clássica de pepperoni'],
  'Garden Vegetable Pizza':['田園蔬菜薄餅','Pizza de legumes'],
  'Fresh Basil Margherita':['鮮羅勒瑪格麗塔薄餅','Marguerita com manjericão fresco'],
  'Pesto Shrimp & Zucchini Pizza':['青醬蝦仁翠玉瓜薄餅','Pizza de camarão e abobrinha ao pesto'],
  'Pear & Gorgonzola Pizza':['梨子藍芝士薄餅','Pizza de pera com gorgonzola'],
  'Classic Cheese Pizza':['經典芝士薄餅','Pizza clássica de queijo'],
  'Pizza menu':['薄餅餐單','Cardápio de pizzas'],
  'Crust':['餅底','Massa'],
  'Choose pizza crust':['選擇餅底','Escolha a massa'],
  'Close crust selection':['關閉餅底選擇','Fechar seleção de massa'],
  'Choose 1st pizza':['選擇第一款薄餅','Escolha a 1ª pizza'],
  'Choose 2nd pizza':['選擇第二款薄餅','Escolha a 2ª pizza'],
  'Choose 3rd pizza':['選擇第三款薄餅','Escolha a 3ª pizza'],
  'Choose first pizza':['選擇第一款薄餅','Escolha a primeira pizza'],
  'Choose second pizza':['選擇第二款薄餅','Escolha a segunda pizza'],
  'Choose third pizza':['選擇第三款薄餅','Escolha a terceira pizza'],
  'Selected Drink x 2':['選擇兩款飲品','Escolha 2 bebidas'],
  'Frequently ordered together':['常見配搭','Peça também'],
  'Two signature pizzas':['兩款招牌薄餅','Duas pizzas especiais'],
  'Two small pizzas and two drinks · Extra crusts and sides priced separately':['兩個細薄餅及兩杯飲品 · 指定餅底及小食另收費','Duas pizzas pequenas e duas bebidas. Algumas massas e acompanhamentos têm custo extra.'],
  'Three small pizzas · Extra crusts and sides priced separately':['三個細薄餅 · 指定餅底及小食另收費','Três pizzas pequenas. Algumas massas e acompanhamentos têm custo extra.'],
  'Toppings and Pizza Drizzle':['配料及醬汁','Ingredientes e molhos'],
  'Pan':['厚餅底','Massa pan'],
  'Pan®':['厚餅底 Pan®','Massa Pan®'],
  'Thin N Crispy':['香脆薄餅底','Massa fina e crocante'],
  'Crunchy Thin Crust':['香脆薄餅底','Massa fina e crocante'],
  'Handcrafted Sourdough':['手製酸種餅底','Massa artesanal de fermentação natural'],
  'Stuffed Crust':['夾心餅邊','Borda recheada'],
  'Golden Crust™':['金黃餅邊','Borda dourada'],
  'Sliced Mushrooms':['蘑菇片','Cogumelos fatiados'],
  'Grilled Chicken':['烤雞肉','Frango grelhado'],
  'Fresh Cut Tomatoes':['鮮番茄片','Tomate fresco fatiado'],
  'Green Jalapeño Peppers':['墨西哥青辣椒','Pimenta jalapeño verde'],
  'Mozzarella Cheese':['水牛芝士','Queijo mussarela'],
  'Peri Peri Drizzle':['香辣醬','Molho piri-piri'],
  'Sliced Jalapenos-S':['墨西哥辣椒片','Jalapeños fatiados'],
  'Fresh Cut Onions':['鮮洋葱','Cebola fresca'],
  'Mozzarella':['水牛芝士','Mussarela'],
  'Tomatoes':['番茄','Tomates'],
  'Mushrooms':['蘑菇','Cogumelos'],
  'Fresh Garlic':['鮮蒜','Alho fresco'],
  'Pizza Sauce':['薄餅醬','Molho de pizza'],
  'Triple Coriander Max Pizza with Honey & Coriander DIP':['三重芫荽薄餅配蜜糖芫荽醬','Pizza de coentro triplo com molho de mel e coentro'],
  'Hot Honey Lemon & Pepperoni':['辣蜜檸檬辣肉腸薄餅','Pepperoni com limão e mel picante'],
  'Handmade Pesto Chicken Pizza':['手製青醬雞肉薄餅','Pizza artesanal de frango com pesto'],
  'Bulgogi Pizza':['韓式烤牛肉薄餅','Pizza de carne coreana'],
  'Hawaiian Paradise':['夏威夷薄餅','Pizza havaiana'],
  'Cheese Mania':['芝士盛宴薄餅','Pizza de queijos'],
  'Italian Pepperoni':['意式辣肉腸薄餅','Pepperoni italiano'],
  'Italian Delight':['意大利風味薄餅','Pizza italiana'],
  'Thousand Island Seafood':['千島海鮮薄餅','Frutos do mar com molho rosé'],
  'Supreme':['至尊薄餅','Suprema'],
  'Meat Lover Supreme':['至尊肉食薄餅','Suprema de carnes'],
  'Green Supreme':['至尊蔬菜薄餅','Suprema de legumes'],
  'Seafood Supreme':['至尊海鮮薄餅','Suprema de frutos do mar'],
  'Aka-Gold Passion Fruit Four Seasons Oolong':['熱情果四季烏龍','Chá oolong com maracujá'],
  'Iced Peach Oolong Tea with Milk Cap':['凍蜜桃烏龍奶蓋茶','Chá oolong gelado de pêssego com espuma de leite'],
  'Peach Oolong Tea with Milk Cap':['蜜桃烏龍奶蓋茶','Chá oolong de pêssego com espuma de leite'],
  'Iced Peach Oolong Tea':['凍蜜桃烏龍茶','Chá oolong gelado de pêssego'],
  'Creamy Chicken Mushroom Soup':['忌廉雞肉蘑菇湯','Sopa cremosa de frango e cogumelos'],
  'Nestea Lemon Tea 250ml':['雀巢檸檬茶 250 毫升','Chá de limão Nestea 250 ml'],
  'Authentic Tea House Dahongpao Oolong Tea (No Sugar) 250ml':['淳茶舍大紅袍烏龍茶（無糖）250 毫升','Chá oolong Dahongpao sem açúcar 250 ml'],
  'Authentic Tea House Yinhao Jasmine Green Tea (No Sugar) 250ml':['淳茶舍銀毫茉莉綠茶（無糖）250 毫升','Chá verde de jasmim sem açúcar 250 ml'],
  'Healthworks Sugarcane Ri and Sea Coconut Drink 250ml':['健康工房蔗汁海底椰 250 毫升','Bebida de cana e coco 250 ml'],
  'Bonaqua Mineral Water 500ml':['飛雪礦泉水 500 毫升','Água mineral Bonaqua 500 ml'],
  'Soda Water (330ml)':['梳打水 330 毫升','Água com gás 330 ml'],
  'French Fries with Truffle':['松露薯條','Batata frita com trufa'],
  'Signature Garlic Bread':['招牌蒜蓉包','Pão de alho especial'],
  'American BBQ Chicken Wing (8 pcs)':['美式燒烤雞翼（8 隻）','Asas de frango ao barbecue (8 unidades)'],
  'Fanta Laranja 600ml':['芬達橙味汽水 600 毫升','Fanta Laranja 600 ml']
};

const descriptions = {
  'Tandoori prawns with lime and coriander':['印度烤蝦配青檸及芫荽','Camarão tandoori com limão e coentro'],
  'Chargrilled salmon with fresh mint chutney':['炭烤三文魚配鮮薄荷醬','Salmão grelhado com molho de hortelã'],
  'Yellow lentils, cumin rice and fresh coriander':['黃扁豆、孜然飯及鮮芫荽','Lentilha amarela, arroz com cominho e coentro fresco'],
  'Flaky flatbread with melted butter':['香脆薄餅配融化牛油','Pão folhado com manteiga derretida'],
  'Saffron rice with marinated chicken':['番紅花飯配醃製雞肉','Arroz com açafrão e frango marinado'],
  'Chickpeas simmered in tomato and ginger':['番茄薑汁燴鷹嘴豆','Grão-de-bico cozido com tomate e gengibre'],
  'Chilled orange soda':['凍橙味汽水','Refrigerante de laranja gelado'],
  'Espresso with steamed milk and a delicate layer of foam.':['濃縮咖啡配熱鮮奶及細滑奶泡。','Espresso com leite vaporizado e uma fina camada de espuma.'],
  'Delicious Teavana green tea mixed with still lemonade and hand-shaken with ice. Allergens- NA':['Teavana 綠茶加入檸檬水及冰塊，手搖調製。未提供致敏原資料。','Chá verde Teavana com limonada sem gás, batido à mão com gelo. Informações sobre alergênicos indisponíveis.'],
  'Beef patty, cheddar, pickles and house sauce':['牛肉漢堡扒、車打芝士、酸瓜及秘製醬汁','Carne bovina, cheddar, picles e molho da casa'],
  'Burger, fries, drink and apple pie':['漢堡、薯條、飲品及蘋果批','Hambúrguer, batata frita, bebida e torta de maçã'],
  'Grilled chicken, lettuce and tomato':['烤雞肉、生菜及番茄','Frango grelhado, alface e tomate'],
  'Beef patty, onions and BBQ sauce':['牛肉漢堡扒、洋葱及燒烤醬','Carne bovina, cebola e molho barbecue'],
  'Classic salted fries':['經典鹽味薯條','Batata frita com sal'],
  'Seasoned curly fries':['香料扭扭薯條','Batata em espiral temperada'],
  'Warm apple filling':['暖蘋果餡','Recheio de maçã quentinho'],
  'A classic cheeseburger, large fries, a drink and an apple pie.':['經典芝士漢堡、大薯條、飲品及蘋果批。','Cheeseburger clássico, batata frita grande, bebida e torta de maçã.'],
  'Freshly baked pizza':['新鮮出爐的薄餅','Pizza assada na hora'],
  'Enjoy the best of both worlds with our Half & Half Pizza, two flavors on one pizza, made just the way you like it.':['雙拼薄餅，一個薄餅享受兩款口味。','Pizza meio a meio com dois sabores na mesma pizza.'],
  'Grilled chicken, garlic sauce and pickles wrapped in toasted flatbread.':['烤薄餅包裹烤雞肉、蒜蓉醬及酸瓜。','Frango grelhado, molho de alho e picles no pão sírio tostado.'],
  'Chargrilled beef skewers with fresh tomatoes and herbs.':['炭烤牛肉串配鮮番茄及香草。','Espetinhos de carne na brasa com tomate fresco e ervas.'],
  'Fragrant basmati rice with chicken and spices.':['印度香米配雞肉及香料。','Arroz basmati com frango e especiarias.'],
  'Flaky flatbread brushed with butter and served warm.':['香脆薄餅塗上牛油，趁熱享用。','Pão folhado com manteiga servido quente.'],
  'Pasta tossed in a creamy sauce with herbs and parmesan.':['意粉配忌廉醬、香草及巴馬臣芝士。','Massa ao molho cremoso com ervas e parmesão.'],
  'Grilled beef, barbecue sauce, lettuce and tomato on a toasted bun.':['烘烤麵包夾烤牛肉、燒烤醬、生菜及番茄。','Carne grelhada, barbecue, alface e tomate no pão tostado.'],
  'Grilled beef with melted cheese, lettuce and tomato.':['烤牛肉配融化芝士、生菜及番茄。','Carne grelhada com queijo derretido, alface e tomate.'],
  'Grilled beef with cheese, pickles and a toasted bun.':['烘烤麵包夾烤牛肉、芝士及酸瓜。','Carne grelhada com queijo e picles no pão tostado.'],
  'Roasted mushrooms with a savory herb filling.':['香草餡焗蘑菇。','Cogumelos assados e recheados com ervas.'],
  'Golden potatoes with a light sprinkling of salt.':['金黃薯條，灑上少許鹽。','Batatas douradas com uma pitada de sal.'],
  'Soft sponge cake with mango and cream.':['鬆軟海綿蛋糕配芒果及忌廉。','Pão de ló macio com manga e creme.'],
  'Rich chocolate sponge with a smooth chocolate topping.':['濃郁朱古力蛋糕配幼滑朱古力醬。','Bolo de chocolate com cobertura cremosa de chocolate.'],
  'Creamy vanilla ice cream served chilled.':['幼滑雲呢拿雪糕。','Sorvete cremoso de baunilha.'],
  'Warm apple filling in a crisp pastry crust.':['酥脆批皮包裹暖蘋果餡。','Massa crocante com recheio de maçã quentinho.'],
  'Rice noodles with vegetables and a savory sauce.':['米粉配蔬菜及惹味醬汁。','Macarrão de arroz com legumes e molho temperado.'],
  'Stir-fried noodles with vegetables and chilli.':['蔬菜辣椒炒麵。','Macarrão salteado com legumes e pimenta.'],
  'Steamed rice served with seasoned chicken.':['白飯配調味雞肉。','Arroz cozido no vapor com frango temperado.'],
  'A chilled blend of mango and milk.':['芒果鮮奶特飲。','Bebida gelada de manga com leite.'],
  'Finely shaved ice with a sweet fruit topping.':['幼細刨冰配甜水果。','Raspadinha com cobertura de frutas.'],
  'Eggs cooked in a lightly spiced tomato and pepper sauce.':['雞蛋以微辣番茄甜椒醬燴煮。','Ovos cozidos em molho de tomate e pimentão com especiarias.'],
  'Tomato sauce, mozzarella and pepperoni on a baked crust.':['焗薄餅配番茄醬、水牛芝士及辣肉腸。','Massa assada com molho de tomate, mussarela e pepperoni.'],
  'Tomato, mozzarella and fresh basil.':['番茄、水牛芝士及鮮羅勒。','Tomate, mussarela e manjericão fresco.'],
  'Toasted bread with garlic butter.':['烘烤麵包配蒜蓉牛油。','Pão tostado com manteiga de alho.'],
  'Chilled cola · 330 ml':['凍可樂 · 330 毫升','Refrigerante de cola gelado · 330 ml'],
  'Lemon-lime soda · 330 ml':['檸檬青檸汽水 · 330 毫升','Refrigerante de limão · 330 ml'],
  'Orange soda · 330 ml':['橙味汽水 · 330 毫升','Refrigerante de laranja · 330 ml'],
  'Milk chocolate · 100 g':['牛奶朱古力 · 100 克','Chocolate ao leite · 100 g']
};

const copy = {...labels, ...dishes, ...descriptions,
  'Submit':['提交','Enviar'],
  'Demo chat':['示範對話','Conversa de demonstração'],
  'Demo':['示範','Demonstração'],
  'Demo call':['示範通話','Ligação de demonstração'],
  'Restaurant':['餐廳','Restaurante'],
  'Courier':['外送員','Entregador'],
  '50+ ordered recently':['最近已售逾 50 份','Mais de 50 pedidos recentes'],
  '25% off selected pizzas':['指定薄餅 7.5 折','25% de desconto em pizzas selecionadas'],
  '50% off selected drinks':['指定飲品半價','50% de desconto em bebidas selecionadas'],
  '25% off select':['指定商品 7.5 折','25% em itens selecionados'],
  'EID Edition, Free Delivery, 50% off':['開齋節優惠，免運費，半價','Especial de Eid, entrega grátis e 50% de desconto'],
  'EID Meals, Order now, 60% off':['開齋節套餐，立即下單，4 折','Refeições de Eid, peça agora com 60% de desconto'],
  '20% off, minimum order R$ 250, browse restaurants':['滿 R$ 250 享 8 折，瀏覽餐廳','20% de desconto em pedidos a partir de R$ 250. Ver restaurantes'],
  'Abertura da Copa do Mundo':['世界盃開幕','Abertura da Copa do Mundo'],
  'Novas lojas selecionadas':['精選新店','Novas lojas selecionadas'],
  'Add Club':['加入 Club','Adesão ao Club'],
  'Remove Club':['取消加入 Club','Remover adesão ao Club'],
  'Add voucher pack':['購買優惠券套裝','Comprar pacote de cupons'],
  'Remove voucher pack':['取消購買優惠券套裝','Remover pacote de cupons']
};

function localized(zh, pt, original) {
  return language === 'zh-HK' ? zh : language === 'pt-BR' ? pt : original;
}

function translateLabel(source) {
  if (language === 'en' || !source) return source;
  const value = source.trim();
  const pair = copy[value];
  if (Array.isArray(pair)) return localized(pair[0], pair[1], source);
  const choose = (zh, pt) => localized(zh, pt, source);
  const product = value.match(/^(.+), ((?:QR|KD|R\$|\$)\s*[\d.,]+)$/);
  if (product) return translateLabel(product[1]) + choose('，', ', ') + product[2];
  let match = value.match(/^(\d+)% off (Visa )?voucher (applied|available)$/);
  if (match) {
    const [,rate,brand,status] = match;
    const discount = 100 - Number(rate);
    const coupon = (brand || '') + discount / 10 + ' 折券';
    return choose((status === 'applied' ? '已使用 ' : '可使用 ') + coupon,
      'Cupom ' + (brand || '') + 'de ' + rate + '% ' + (status === 'applied' ? 'aplicado' : 'disponível'));
  }
  match = value.match(/^(?:Up to |Até )?(\d+)% off(?: (.+))?$/i);
  if (match) {
    const [,rate, minimum] = match;
    const max = /^(?:Up to|Até)/i.test(value);
    const discount = 100 - Number(rate);
    const folds = discount / 10;
    const zh = (max ? '低至 ' : '') + folds + ' 折';
    const pt = (max ? 'Até ' : '') + rate + '% de desconto';
    return minimum ? choose('滿 ' + minimum.replace(/\+$/, '') + ' 享 ' + zh, pt + ' a partir de ' + minimum.replace(/\+$/, '')) : choose(zh, pt);
  }
  match = value.match(/^Up to (.+)$/);
  if (match) return choose('最多減 ' + match[1], 'Até ' + match[1] + ' de desconto');
  match = value.match(/^Min\. order (.+)$/);
  if (match) return choose('最低消費 ' + match[1], 'Pedido mín. ' + match[1]);
  match = value.match(/^(.+?) · Free at (.+)$/);
  if (match) return choose(match[1] + ' · 滿 ' + match[2] + ' 免運費', match[1] + ' · Grátis a partir de ' + match[2]);
  match = value.match(/^(.+?) delivery$/);
  if (match) return choose('運費 ' + match[1], 'Entrega ' + match[1]);
  match = value.match(/^(\d+) (items|stars)$/);
  if (match) return choose(match[1] + (match[2] === 'items' ? ' 件' : ' 星'), match[1] + (match[2] === 'items' ? ' itens' : ' estrelas'));
  if (value.includes(', ') && value.split(', ').every(part => copy[part] || /^\d+ × /.test(part))) {
    return value.split(', ').map(translateLabel).join(choose('、', ', '));
  }
  match = value.match(/^(\d+) × (.+)$/);
  if (match) return match[1] + ' × ' + translateLabel(match[2]);
  match = value.match(/^(?:Est\. arrival|Est arrival) (.+)$/);
  if (match) return choose('預計送達 ' + match[1], 'Previsão de entrega ' + match[1]);
  match = value.match(/^Looking good \((\d+)s\)$/);
  if (match) return choose('確認訂單（' + match[1] + ' 秒）','Confirmar (' + match[1] + 's)');
  match = value.match(/^(.+?) (?:off )?voucher applied$/);
  if (match) return choose('已使用優惠券，減 ' + match[1], 'Cupom aplicado: ' + match[1] + ' de desconto');
  match = value.match(/^(.+) off available at checkout$/);
  if (match) return choose('結帳時可減 ' + match[1], 'Desconto de ' + match[1] + ' ao finalizar');
  if (value.startsWith('Add ') && value.endsWith(' for')) return choose('再加 ' + value.slice(4,-4) + ' 即享','Faltam ' + value.slice(4,-4) + ' para');
  match = value.match(/^(Increase|Decrease|Remove|More|Add) (.+)$/);
  if (match && !value.includes(' to get') && !value.includes(' for ')) {
    const actions = {Add:['加購','Adicionar'], Increase:['增加','Aumentar'], Decrease:['減少','Diminuir'], Remove:['移除','Remover'], More:['更多','Mais']};
    const action = actions[match[1]];
    return choose(action[0] + ' ' + translateLabel(match[2]), action[1] + ' ' + translateLabel(match[2]));
  }
  match = value.match(/^Cart \((\d+)\)$/);
  if (match) return translateLabel('Cart') + ' (' + match[1] + ')';
  match = value.match(/^Delivery code (\d+)$/);
  if (match) return translateLabel('Delivery code') + ' ' + match[1];
  match = value.match(/^Select 2 · (.+)$/);
  if (match) return translateLabel('Select 2') + ' · ' + match[1];
  match = value.match(/^(.+?) · (.+)$/);
  if (match) return translateLabel(match[1]) + ' · ' + translateLabel(match[2]);
  if (value.startsWith('Club savings ')) return choose('會員已慳 ' + value.slice(13), 'Economia com o Club ' + value.slice(13));
  match = value.match(/^Save (extra )?(.+?) with Club$/);
  if (match) return choose('加入 Club 可再慳 ' + match[2], 'Economize mais ' + match[2] + ' com o Club');
  if (value.startsWith('5 coupons: 1 for now, 4 for later. ')) {
    const parts = value.match(/later\. (.+) for the pack\. (.+) off this order\./);
    if (parts) return choose('優惠券套裝售價 ' + parts[1] + '，共 5 張。今單使用 1 張減 ' + parts[2] + '，其餘 4 張留待下次。', 'Pacote de 5 cupons por ' + parts[1] + '. Use 1 neste pedido para economizar ' + parts[2] + ' e guarde 4 para depois.');
  }
  if (value.startsWith('Saved ')) return choose('已慳 ' + value.slice(6), 'Economia de ' + value.slice(6));
  if (value.startsWith('Extra Club discount ')) return choose('會員額外折扣 ' + value.slice(20), 'Desconto extra do Club ' + value.slice(20));
  if (value.startsWith('Club fee ')) return translateLabel('Club fee') + ' ' + value.slice(9);
  if (/^Get a .+ voucher if delivered after /.test(value)) {
    const [,amount,deadline] = value.match(/^Get a (.+) voucher if delivered after (.+)\.$/);
    return choose('如在 ' + deadline + ' 後送達，可獲 ' + amount + ' 優惠券。','Se a entrega ocorrer após ' + deadline + ', você recebe um cupom de ' + amount + '.');
  }
  if (value.includes(' reminded at ')) {
    const [who,time] = value.split(' reminded at ');
    return choose('已於 ' + time + ' 提醒' + translateLabel(who), translateLabel(who) + ' recebeu um lembrete às ' + time);
  }
  if (value.startsWith('Motorcycle ')) return choose('電單車','Moto') + value.slice(10);
  if (value.endsWith('orders')) return value.replace(/orders$/, choose(' 宗訂單',' pedidos'));
  if (value.endsWith(' min') || /\dmin$/.test(value)) return value.replace(/\s*min$/, choose(' 分鐘',' min'));
  if (value === 'min') return choose('分鐘','min');
  if (value === 'Arrives in') return choose('約','Chega em');
  if (value.endsWith(' min ·') || value.includes('min ·')) return value.replace(/\s*min\b/g, choose(' 分鐘',' min'));

  if (value.startsWith('Arrived before ') || value.startsWith('Arrived by ')) {
    const time = value.match(/\d{1,2}:\d{2}/)?.[0];
    if (time) return choose('於 ' + time + ' 前送達', 'Entregue até ' + time);
  }
  if (value === 'as') return '';
  if (value === 'as promised' || value === 'promised') return choose('符合送達承諾','Dentro do prazo');
  if (value === 'Get' || value === 'Get a') return choose('逾時送達可獲','Ganhe um cupom de');
  if (value.startsWith('voucher if ')) return choose('優惠券（' + value.split(' ').at(-1) + ' 後送達）','se o pedido chegar após ' + value.split(' ').at(-1));

  if (value === 'Up to') return choose('低至','Até');
  if (value === 'off') return choose('折','de desconto');
  if (value === 'for') return choose('即可享','para ter');
  if (value === 'coupon unlocked!') return choose('優惠券已解鎖','liberado!');
  if (value === 'available at checkout') return choose('結帳時可用','ao finalizar');
  if (value === 'You’ve got') return choose('已獲','Você ganhou');
  if (value === 'Free delivery!') return choose('免運費！','entrega grátis!');
  if (value === 'Buy coupon to save') return choose('購買優惠券套裝即慳','Compre cupons e economize');
  if (value === 'now') return choose('','agora');
  if (value === 'with voucher') return choose('（使用優惠券）','com cupom');
  if (value.startsWith('Add ') && value.endsWith(' to get')) return choose('再加 ' + value.slice(4,-7) + ' 即享','Faltam ' + value.slice(4,-7) + ' para');
  if (value.startsWith('Add ') && value.includes(' for ')) {
    const [amount,offer] = value.slice(4).split(' for ');
    return choose('再加 ' + amount + ' 即享 ' + translateLabel(offer),'Faltam ' + amount + ' para ' + translateLabel(offer));
  }
  return source;
}

function searchKey(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
}

function matchesSearch(value, query, prefix = false) {
  const needle = searchKey(query);
  return [value, translateLabel(value)].some(text => prefix ? searchKey(text).startsWith(needle) : searchKey(text).includes(needle));
}

// Keep originals per node, so changing language never reparses a menu, replaces
// a form control, loses a scroll position or rewrites a customer's input.
const originalText = new WeakMap();
const localAttributes = ['aria-label','placeholder','alt'];
function translateNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (!node.data.trim() || node.parentElement?.closest('script,style,textarea,[translate="no"],[data-language]')) return;
    const previous = originalText.get(node);
    const source = previous?.display === node.data ? previous.source : node.data;
    const parent = node.parentElement;
    let value = translateLabel(source);
    if (parent?.matches('.highlights .photos') && language === 'pt-BR' && source.trim() === 'Store photos') value = 'Fotos';
    if (parent?.matches('.br-vouchers strong, .weekend-vouchers strong, .discount, .br-offer-art em, .weekend-photo em, .cart-price-discount, .result-photo em') && language === 'pt-BR') {
      value = source.replace(/% off/i, '% OFF');
    }
    if (parent?.matches('.br-benefits span') && language === 'pt-BR') {
      value = {'Up to 35% off':'Até 35% OFF','Trackable Delivery':'Rastreio','On-time Promise':'Entrega no prazo'}[source.trim()] || value;
    }
    if (parent?.matches('.promo-copy strong') && source.trim() === 'Save') value = localized('即慳','Economize',source);
    if (parent?.matches('.promo-copy strong') && source.trim() === 'Buy coupon to save') value = localized('購買優惠券套裝即慳','Compre o pacote e economize',source);
    if (parent?.matches('.promo-copy strong em, .saving strong em, .promo-strip strong em') && language === 'pt-BR' && source.startsWith('R$ ')) value = source.replace('R$ ', 'R$ ');
    if (parent?.matches('.group > p, .crust-group > p') && source.trim() === 'Done') value = localized('已完成','Escolha concluída',source);
    if (parent?.matches('.store .offers strong') && language === 'pt-BR') {
      const offer = source.trim().match(/^(\d+)% off (.+)\+$/);
      if (offer) value = offer[1] + '% OFF a partir de ' + offer[2];
    }
    if (parent?.matches('.promo-copy strong, .saving strong, .promo-strip strong') && source.trim() === 'Free delivery') value = localized('免運費','entrega grátis',source);
    if (parent?.matches('.profile-links em') && language === 'zh-HK' && source === '50%') value = '5';
    if (parent?.matches('.profile-links small') && language === 'pt-BR' && source.trim() === 'off') value = 'OFF';
    if (parent?.matches('.order-store em') && language === 'pt-BR') value = source.replace(/% off/i, '% OFF');
    if (parent?.matches('.store .identity p') && source.trim().endsWith('Min.')) {
      value = translateLabel(source.trim().slice(0,-4).trim()) + ' ' + translateLabel('Min.');
    }
    if (parent?.matches('.choice span') && source.trim() === 'Medium') value = localized('中辣','Picância média',source);
    const display = value === source ? source : source.replace(source.trim(), value);
    originalText.set(node, {source, display});
    if (node.data !== display) node.data = display;
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.closest('[translate="no"],[data-language]')) return;
  const attributes = originalText.get(node) || {};
  for (const key of localAttributes) {
    const current = node.getAttribute(key);
    if (!current) continue;
    const source = attributes[key]?.display === current ? attributes[key].source : current;
    const display = translateLabel(source);
    attributes[key] = {source,display};
    if (current !== display) node.setAttribute(key,display);
  }
  if (Object.keys(attributes).length) originalText.set(node, attributes);
}
function translateTree(root) {
  translateNode(root);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) translateNode(walker.currentNode);
}
const languageObserver = new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'childList') record.addedNodes.forEach(translateTree);
    else translateNode(record.target);
  }
});

function updateLanguageControl() {
  const current = regionChoices.find(button => button.dataset.regionChoice === region);
  regionBall.setAttribute('aria-label', translateLabel('Region and language') + ' · ' +
    translateLabel(originalText.get(current.firstChild)?.source || current.textContent) + ' · ' + languageNames[language]);
  regionOptions.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  const profileLanguage = $('.profile-rows [data-change-language] small');
  if (profileLanguage) profileLanguage.textContent = languageNames[language];
}

function setLanguage(next) {
  if (!Object.hasOwn(languageNames, next)) return;
  language = next;
  sessionStorage.setItem('keeta-language', language);
  document.documentElement.lang = language;
  document.documentElement.dir = 'ltr';
  languageObserver.disconnect();
  translateTree(document.body);
  updateLanguageControl();
  if (language !== 'en') {
    languageObserver.observe(document.body, {
      childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:localAttributes
    });
  }
  if (homeFeed.classList.contains('suggesting')) showSuggestions();
}
