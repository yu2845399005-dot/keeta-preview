// Translation keys are the demo's original English labels. Menu IDs, search
// filters, order data and user-entered text stay independent of the UI language.
const languageNames = {en:'English', 'zh-CN':'简体中文', 'zh-HK':'繁體中文', 'pt-BR':'Português'};
const savedLanguage = sessionStorage.getItem('keeta-language');
let language = Object.hasOwn(languageNames, savedLanguage) ? savedLanguage : 'en';
// Translation columns: zh-HK, pt-BR, zh-CN.
const labels = {
  'Region':['地區','Região','地区'],
  'View order':['查看訂單','Ver pedido','查看订单'],
  'Price':['價格','Preço','价格'],
  'Hamburgers':['漢堡','Hambúrgueres','汉堡'],
  'Snacks':['小食','Lanches','小吃'],
  'Coffee shop':['咖啡店','Cafeteria','咖啡店'],
  'English':['英文','Inglês','英文'],
  'Language':['語言','Idioma','语言'],
  'Region and language':['地區及語言','Região e idioma','地区和语言'],
  'KSA':['沙特阿拉伯','Arábia Saudita','沙特阿拉伯'],
  'Qatar':['卡塔爾','Catar','卡塔尔'],
  'Doha':['多哈','Doha','多哈'],
  'Gathering picks':['聚餐精選','Sugestões para partilhar','聚餐精选'],
  'Brazil':['巴西','Brasil','巴西'],
  'Hong Kong':['香港','Hong Kong','香港'],
  'Riyadh':['利雅得','Riade','利雅得'],
  'Sao Paulo':['聖保羅','São Paulo','圣保罗'],
  'Main navigation':['主選單','Navegação principal','主菜单'],
  'Home':['首頁','Início','首页'],
  'Profile':['個人檔案','Perfil','个人资料'],
  'Show Profile':['查看個人檔案','Ver perfil','查看个人资料'],
  'My orders':['我的訂單','Meus pedidos','我的订单'],
  'Order updates':['訂單通知','Atualizações dos pedidos','订单通知'],
  'Orders':['訂單','Pedidos','订单'],
  'Cart':['購物車','Carrinho','购物车'],
  'Back':['返回','Voltar','返回'],
  'Go back':['返回','Voltar','返回'],
  'Close':['關閉','Fechar','关闭'],
  'Next':['下一步','Avançar','下一步'],
  'Done':['完成','Concluir','完成'],
  'Cancel':['取消','Cancelar','取消'],
  'Confirm':['確認','Confirmar','确认'],
  'Save':['儲存','Salvar','保存'],
  'Edit':['編輯','Editar','编辑'],
  'Share':['分享','Compartilhar','分享'],
  'Favorite':['收藏','Favoritar','收藏'],
  'Invite':['邀請好友','Convidar','邀请好友'],
  'View More':['查看更多','Ver mais','查看更多'],
  'View Less':['收起','Ver menos','收起'],
  'Search':['搜尋','Buscar','搜索'],
  'All restaurants':['所有餐廳','Todos os restaurantes','所有餐厅'],
  'Search restaurants and dishes':['搜尋餐廳及菜式','Buscar restaurantes e pratos','搜索餐厅及菜品'],
  'Clear search':['清除搜尋內容','Limpar busca','清除搜索内容'],
  'Clear recent searches':['清除搜尋紀錄','Limpar buscas recentes','清除搜索记录'],
  'Search suggestions':['搜尋建議','Sugestões de busca','搜索建议'],
  'Recent searched':['最近搜尋','Buscas recentes','最近搜索'],
  'History searched':['搜尋紀錄','Histórico','搜索记录'],
  'Popular searches':['熱門搜尋','Buscas em alta','热门搜索'],
  'Popular brands':['熱門品牌','Marcas em alta','热门品牌'],
  'Search for':['搜尋','Buscar por','搜索'],
  'Search category':['搜尋類別','Categoria da busca','搜索类别'],
  'No results found':['找不到相關結果','Nenhum resultado encontrado','找不到相关结果'],
  'No restaurants found':['找不到相關餐廳','Nenhum restaurante encontrado','找不到相关餐厅'],
  'No grocery results found':['找不到相關雜貨','Nenhum mercado encontrado','找不到相关商超'],
  'in Food':['在餐飲中搜尋','Em restaurantes','在美食中搜索'],
  'in Grocery':['在雜貨中搜尋','Em mercados','在商超中搜索'],
  'All':['全部','Tudo','全部'],
  'Food':['餐飲','Restaurantes','美食'],
  'Grocery':['雜貨','Mercados','商超'],
  'Groceries':['雜貨','Produtos de mercado','商超'],
  'Food categories':['美食分類','Categorias de comida','美食分类'],
  'Sort by':['排序','Ordenar por','排序'],
  'Recommended':['推薦','Recomendados','推荐'],
  'Rating':['評分','Avaliação','评分'],
  'Ratings 4.0':['評分 4.0 或以上','Nota 4,0 ou mais','4.0 分及以上'],
  'Delivery time':['送餐時間','Tempo de entrega','送餐时间'],
  'Under 30 min':['30 分鐘內','Até 30 min','30 分钟内'],
  'New':['新店','Novos','新店'],
  'Cuisines':['菜系','Culinárias','菜系'],
  'All cuisines':['所有菜系','Todas as culinárias','所有菜系'],
  'Meal vouchers':['餐飲優惠券','Cupons de refeição','餐饮优惠券'],
  'All vouchers':['所有優惠券','Todos os cupons','所有优惠券'],
  'Vouchers':['優惠券','Cupons','优惠券'],
  'Coupons':['優惠券','Cupons','优惠券'],
  'Koupon':['優惠券','Cupons','优惠券'],
  'Super Saver':['超值優惠','Superofertas','超值优惠'],
  'Pizza':['薄餅','Pizza','披萨'],
  'Japanese':['日本菜','Japonesa','日本菜'],
  'Japonesa':['日本菜','Japonesa','日本菜'],
  'Chinese':['中菜','Chinesa','中餐'],
  'Brazilian':['巴西菜','Brasileira','巴西菜'],
  'Brasileira':['巴西菜','Brasileira','巴西菜'],
  'Indian':['印度菜','Indiana','印度菜'],
  'Turkish':['土耳其菜','Turca','土耳其菜'],
  'Italian':['意大利菜','Italiana','意大利菜'],
  'Grill':['燒烤','Grelhados','烧烤'],
  'Rice':['飯類','Arroz','饭类'],
  'Ramen':['拉麵','Lámen','拉面'],
  'Chicken':['雞肉','Frango','鸡肉'],
  'Burgers':['漢堡','Hambúrgueres','汉堡'],
  'Burger':['漢堡','Hambúrguer','汉堡'],
  'Lanches':['輕食','Lanches','轻食'],
  'Dessert':['甜品','Sobremesa','甜品'],
  'Desserts':['甜品','Sobremesas','甜品'],
  'Sweets':['甜食','Doces','甜食'],
  'Coffee':['咖啡','Café','咖啡'],
  'Cafeteria':['咖啡店','Cafeteria','咖啡店'],
  'Tea':['茶飲','Chás','茶饮'],
  'Ice Cream':['雪糕','Sorvete','冰淇淋'],
  'Healthy':['健康餐','Saudável','健康餐'],
  'Saudável':['健康餐','Saudável','健康餐'],
  'Steak':['牛扒','Bife','牛排'],
  'Cake':['蛋糕','Bolo','蛋糕'],
  'Chocolate':['朱古力','Chocolate','巧克力'],
  'Noodles':['粉麵','Massas','面食'],
  'Fries':['薯條','Batatas fritas','薯条'],
  'Cola':['可樂','Refrigerante de cola','可乐'],
  'Orange':['橙味汽水','Refrigerante de laranja','橙味汽水'],
  'Curry':['咖喱','Curry','咖喱'],
  'Brisket':['牛腩','Peito bovino','牛腩'],
  'Soup':['湯','Sopa','汤'],
  'Meal for one':['一人餐','Para uma pessoa','一人餐'],
  'Meals':['套餐','Refeições','套餐'],
  'Salads':['沙律','Saladas','沙拉'],
  'Sushi':['壽司','Sushi','寿司'],
  'Shawarma':['沙威瑪','Shawarma','沙威玛'],
  'Shakes':['奶昔','Milk-shakes','奶昔'],
  'Shakshuka':['番茄燴蛋','Shakshuka','番茄烩蛋'],
  'Shaved ice':['刨冰','Raspadinha','刨冰'],
  'Kebab':['烤肉串','Kebab','烤肉串'],
  'Rice noodles':['米粉','Macarrão de arroz','米粉'],
  'Offers':['優惠','Ofertas','优惠'],
  'Offers for you':['為你精選的優惠','Ofertas para você','为你精选的优惠'],
  'Gathering':['聚餐優惠','Para compartilhar','聚餐优惠'],
  'Gathering offers':['聚餐優惠','Ofertas para compartilhar','聚餐优惠'],
  'Flash friday':['星期五限時優惠','Sexta de ofertas','周五限时优惠'],
  'Starting from 4 pm':['下午 4 時開始','A partir das 16h','下午 4 点开始'],
  'Daily offers':['每日優惠','Ofertas do dia','每日优惠'],
  'From':['低至','A partir de','低至'],
  'Free':['免費','Grátis','免费'],
  'Grátis':['免費','Grátis','免费'],
  'Free delivery':['免運費','Entrega grátis','免配送费'],
  'Free Delivery':['免運費','Entrega grátis','免配送费'],
  'Trackable Delivery':['追蹤配送進度','Rastreie a entrega','跟踪配送进度'],
  'On-time Promise':['準時送達承諾','Garantia de pontualidade','准时送达承诺'],
  'Delivery':['外送','Entrega','配送'],
  'Pickup':['自取','Retirada','自取'],
  'Pick up':['自取','Retirada','自取'],
  'Delivery fee':['運費','Taxa de entrega','配送费'],
  'Delivery Fee':['運費','Taxa de entrega','配送费'],
  'Use it':['去使用','Usar','去使用'],
  'Claim':['領取','Resgatar','领取'],
  'Claimed':['已領取','Resgatado','已领取'],
  'Claim Now':['立即領取','Resgatar agora','立即领取'],
  'Best for Gathering':['聚餐精選','Para compartilhar','聚餐精选'],
  'happy hour deal':['歡樂時光優惠','Oferta de happy hour','欢乐时光优惠'],
  'Happy hour deal':['歡樂時光優惠','Oferta de happy hour','欢乐时光优惠'],
  'Exclusive Experience':['專屬體驗','Experiência exclusiva','专属体验'],
  'Best Experience':['精選體驗','Experiência especial','精选体验'],
  'Weekend':['週末','Ofertas','周末'],
  'Weekend Drops':['週末優惠','Ofertas do fim de semana','周末优惠'],
  'Drops':['優惠','do fim de semana','优惠'],
  'Weekend top picks':['週末精選','Destaques do fim de semana','周末精选'],
  'Buy 1 get 1':['買一送一','Leve 2 e pague 1','买一送一'],
  'buy 1 get 1':['買一送一','Leve 2 e pague 1','买一送一'],
  'Save more with Club':['加入 Club 慳更多','Economize com o Club','加入 Club 省更多'],
  'Save more with Keeta Club':['加入 Keeta Club 慳更多','Economize com o Keeta Club','加入 Keeta Club 省更多'],
  'Save more with':['加入','Economize com o','加入'],
  'Keeta Club active':['已啟用 Keeta Club','Keeta Club ativo','已启用 Keeta Club'],
  'Join':['加入','Aderir','加入'],
  'Join free':['免費加入','Entrar grátis','免费加入'],
  'Join Keeta Club for free':['免費加入 Keeta Club','Entre grátis no Keeta Club','免费加入 Keeta Club'],
  'Member':['會員','Membro','会员'],
  'Details':['詳情','Detalhes','详情'],
  'Leave Club':['退出 Club','Sair do Club','退出 Club'],
  'Club removed':['已退出 Club','Você saiu do Club','已退出 Club'],
  'Club prices applied':['已套用會員價','Preços do Club aplicados','已使用会员价'],
  'Club prices apply to these dishes at Saffron & Skewers, including items already in your cart.':['以下 Saffron & Skewers 菜式可享會員價，購物車內的同款菜式亦適用。','Os preços do Club valem para estes pratos do Saffron & Skewers, inclusive os que já estão no carrinho.','以下 Saffron & Skewers 菜品可享会员价，购物车内的同款菜品也适用。'],
  'Store photos':['餐廳相片','Fotos do restaurante','餐厅照片'],
  'Store info':['餐廳資料','Informações','餐厅信息'],
  'International, Indian':['環球菜、印度菜','Internacional, indiana','国际美食、印度菜'],
  'Indian, Grill':['印度菜、燒烤','Indiana, grelhados','印度菜、烧烤'],
  'Coffee, Tea':['咖啡、茶飲','Café, chás','咖啡、茶饮'],
  'Pizza, Italian':['薄餅、意大利菜','Pizza, italiana','披萨、意大利菜'],
  'Min.':['最低消費','Pedido mín.','最低消费'],
  '"So delicious and fresh! "':['「新鮮又好味！」','“Delicioso e fresquinho!”','「新鲜又美味！」'],
  '"Grilled over charcoal"':['「炭火燒烤」','“Grelhado na brasa”','「炭火烧烤」'],
  '"Made fresh to order"':['「即叫即製」','“Feito na hora”','「现点现做」'],
  '"Freshly baked, served hot!"':['「新鮮出爐，熱辣辣！」','“Fresquinho e quentinho!”','「刚出炉，趁热吃！」'],
  'Menu':['餐單','Cardápio','菜单'],
  'Menu categories':['餐單分類','Categorias do cardápio','菜单分类'],
  'Promo items':['優惠食品','Itens em promoção','优惠商品'],
  'Picks for you':['為你精選','Para você','为你精选'],
  'Picked for you':['為你精選','Para você','为你精选'],
  'Canteen Area For One':['一人餐','Refeições individuais','一人餐'],
  'Full menu':['完整餐單','Cardápio completo','完整菜单'],
  'More items':['更多食品','Mais itens','更多商品'],
  'Popular':['熱門','Popular','热门'],
  'Signature pizzas':['招牌薄餅','Pizzas especiais','招牌披萨'],
  '#1 Best seller':['人氣第一','Mais vendido','人气第一'],
  'Customisable':['可自選配搭','Personalizável','可自由搭配'],
  'Required':['必選','Obrigatório','必选'],
  'Optional':['選填','Opcional','可选'],
  'Ready':['已選','Selecionado','已选'],
  'Select 1':['選擇 1 項','Escolha 1 opção','选择 1 项'],
  'Select 2':['選擇 2 項','Escolha 2 opções','选择 2 项'],
  'Select up to 10':['最多選擇 10 項','Escolha até 10 opções','最多选择 10 项'],
  'Select 1 crust to continue':['請選擇 1 款餅底以繼續','Escolha 1 massa para continuar','请选择 1 款饼底以继续'],
  'Choose your fries':['選擇薯條','Escolha a batata','选择薯条'],
  'Choose your drink':['選擇飲品','Escolha a bebida','选择饮料'],
  'Special request':['特別要求','Pedido especial','商品备注'],
  'Add a note for the restaurant':['輸入給餐廳的備註','Escreva uma observação para o restaurante','请输入给商家的备注'],
  'We will notify the restaurant of your request. If it cannot be fulfilled, the order cannot be cancelled or refunded.':['我們會將要求轉達餐廳。若餐廳未能配合，訂單仍不可取消或退款。','Vamos informar o restaurante. Se o pedido especial não puder ser atendido, não será possível cancelar o pedido nem receber reembolso.','我们会将备注转达给商家。若商家无法满足要求，订单仍不可取消或退款。'],
  'Size':['尺寸','Tamanho','尺寸'],
  'Small':['細','Pequena','小'],
  'Medium':['中','Média','中'],
  'Large':['大','Grande','大'],
  'Tall':['細杯','Pequeno','小杯'],
  'Grande':['中杯','Médio','中杯'],
  'Venti':['大杯','Grande','大杯'],
  'Options':['選項','Opções','选项'],
  'Sauce':['醬汁','Molho','酱汁'],
  'Garlic sauce':['蒜蓉醬','Molho de alho','蒜蓉酱'],
  'Chilli sauce':['辣椒醬','Molho de pimenta','辣椒酱'],
  'No sauce':['走醬','Sem molho','不要酱料'],
  'Mild':['微辣','Pouco picante','微辣'],
  'Spicy':['辣','Picante','辣'],
  'Original':['原味','Original','原味'],
  'No onions':['走洋葱','Sem cebola','不要洋葱'],
  'No pickles':['走酸瓜','Sem picles','不要酸黄瓜'],
  'Regular salt':['正常鹽量','Sal normal','正常放盐'],
  'Less salt':['少鹽','Pouco sal','少盐'],
  'No salt':['走鹽','Sem sal','不加盐'],
  'Add to cart':['加入購物車','Adicionar','加入购物车'],
  'Add item':['加購','Adicionar','加购'],
  'Add items':['加購','Adicionar','加购'],
  'Increase':['增加數量','Aumentar quantidade','增加数量'],
  'Decrease':['減少數量','Diminuir quantidade','减少数量'],
  'Clear cart':['清空購物車','Esvaziar carrinho','清空购物车'],
  'Clear store cart':['清空這間餐廳的購物車','Remover itens deste restaurante','清空这家餐厅的购物车'],
  'Your cart is empty':['購物車暫時沒有商品','Seu carrinho está vazio','购物车暂时没有商品'],
  'Cart is empty':['購物車暫時沒有商品','Seu carrinho está vazio','购物车暂时没有商品'],
  'Anything else?':['還想加點甚麼？','Quer mais alguma coisa?','还想加点什么？'],
  'Include cutlery':['需要餐具','Incluir talheres','需要餐具'],
  'When unavailable':['如遇缺貨','Se faltar um item','如遇缺货'],
  'Replace':['換其他商品','Substituir','换其他商品'],
  'Refund':['退款','Reembolsar','退款'],
  'Note to restaurant':['給餐廳的備註','Observação para o restaurante','订单备注'],
  'Check out':['結帳','Finalizar','结算'],
  'Order total':['訂單總額','Total do pedido','订单总额'],
  'Items fee':['商品金額','Subtotal dos itens','商品金额'],
  'Item total':['商品總額','Total dos itens','商品总额'],
  'Promotions':['優惠折扣','Promoções','优惠折扣'],
  'Discount':['折扣','Desconto','折扣'],
  'Voucher':['優惠券','Cupom','优惠券'],
  'Voucher pack':['優惠券套裝','Pacote de cupons','券包'],
  'Voucher details':['優惠券詳情','Detalhes do cupom','优惠券详情'],
  'Visa discount':['Visa 優惠','Desconto Visa','Visa 优惠'],
  'Club discount':['會員折扣','Desconto do Club','会员折扣'],
  'Club prices':['會員價','Preços do Club','会员价'],
  'Club fee':['會員費','Taxa do Club','会员费'],
  'Club discount details':['會員折扣詳情','Detalhes do desconto do Club','会员折扣详情'],
  'No voucher available now':['暫無可用優惠券','Nenhum cupom disponível','暂无可用优惠券'],
  'Best voucher applied!':['已套用最優惠的優惠券','Melhor cupom aplicado!','已使用最划算的券'],
  'Best voucher applied':['已套用最優惠的優惠券','Melhor cupom aplicado','已使用最划算的券'],
  'Applied':['已套用','Aplicado','已使用'],
  'Apply':['使用','Usar','使用'],
  'Undo':['取消使用','Remover','取消使用'],
  '5 coupons: 1 for now, 4 for later':['共 5 張：今單用 1 張，餘下 4 張留待下次','5 cupons: 1 agora e 4 para depois','共 5 张，本单可用 1 张，其余 4 张下次使用'],
  'Payment method':['付款方式','Forma de pagamento','付款方式'],
  'Payment':['付款','Pagamento','付款'],
  'Pay':['付款','Pagar','付款'],
  'Address':['地址','Endereço','地址'],
  'City':['城市','Cidade','城市'],
  'Recipient and phone':['收件人及電話','Nome e telefone de quem recebe','收货人及电话'],
  'Delivery instructions':['送餐指示','Instruções de entrega','配送要求'],
  'Hand it to me':['親手交給我','Entregar em mãos','当面交给我'],
  'Add delivery instructions':['新增送餐指示','Adicionar instruções de entrega','添加配送要求'],
  'Est.arrival':['預計送達','Previsão de entrega','预计送达'],
  'Estimated arrival':['預計送達','Previsão de entrega','预计送达'],
  'Estimated pickup':['預計自取時間','Previsão de retirada','预计自取时间'],
  'Placing order…':['正在提交訂單…','Enviando pedido…','正在提交订单…'],
  'Items':['商品','Itens','商品'],
  'item':['件','item','件'],
  'items':['件','itens','件'],
  'Saved':['已節省','Você economizou','已节省'],
  'In progress':['進行中','Em andamento','进行中'],
  'Picked up':['已自取','Retirado','已自取'],
  'Delivered':['已送達','Entregue','已送达'],
  'Order again':['再次下單','Pedir novamente','再次下单'],
  'Track order':['追蹤訂單','Acompanhar pedido','跟踪订单'],
  'Order details':['訂單詳情','Detalhes do pedido','订单详情'],
  'Preparing your order':['餐廳正在準備餐點','Preparando seu pedido','餐厅正在准备餐品'],
  'Ready for pickup':['可以自取','Pronto para retirada','可以自取'],
  'Courier heading to store':['外送員正前往餐廳','Entregador a caminho do restaurante','骑手正前往餐厅'],
  'Delivering to you':['外送員正前往你的地址','Pedido a caminho','骑手正前往你的地址'],
  'Order completed':['訂單已完成','Pedido concluído','订单已完成'],
  'Confirming order':['正在確認訂單','Confirmando pedido','正在确认订单'],
  'Heading to restaurant':['前往餐廳','A caminho do restaurante','前往餐厅'],
  'Heading to you':['送餐途中','A caminho do seu endereço','送餐途中'],
  'Order assistance':['訂單協助','Ajuda com o pedido','订单帮助'],
  'Edit address':['修改地址','Editar endereço','修改地址'],
  'Send reminders':['催單','Enviar lembrete','催单'],
  'Reminder sent':['已發送提醒','Lembrete enviado','已发送提醒'],
  'Delivery code':['收餐碼','Código de entrega','取餐码'],
  'Show this code when receiving your order.':['收到餐點時，請向外送員出示此收餐碼。','Mostre este código ao receber o pedido.','收到餐品时，请向骑手出示此取餐码。'],
  'Center map':['置中地圖','Centralizar mapa','地图居中'],
  'Next stage':['下一階段','Próxima etapa','下一阶段'],
  'Courier information':['外送員資料','Informações do entregador','骑手信息'],
  'Call courier':['致電外送員','Ligar para o entregador','致电骑手'],
  'Chat with courier':['聯絡外送員','Conversar com o entregador','联系骑手'],
  'Chat with restaurant':['聯絡餐廳','Conversar com o restaurante','联系餐厅'],
  'View order items':['查看訂單商品','Ver itens do pedido','查看订单商品'],
  'To Home':['送到家','Entrega em casa','送到家'],
  'Bill summary':['帳單摘要','Resumo da conta','账单摘要'],
  'Price summary':['費用明細','Detalhes do valor','费用明细'],
  'Total paid':['實付總額','Total pago','实付总额'],
  'Order No.':['訂單編號','Nº do pedido','订单编号'],
  'Copy order number':['複製訂單編號','Copiar número do pedido','复制订单编号'],
  'Order number copied':['已複製訂單編號','Número do pedido copiado','已复制订单编号'],
  'Order number':['訂單編號','Número do pedido','订单编号'],
  'Order time':['下單時間','Hora do pedido','下单时间'],
  'Payment time':['付款時間','Hora do pagamento','付款时间'],
  'Expected time':['預計時間','Horário previsto','预计时间'],
  'Order arrived':['訂單已','Pedido chegou','订单已'],
  'early!':['提早送達！','mais cedo!','提早送达！'],
  'Order':['訂單','Pedido','订单'],
  'completed':['已完成','concluído','已完成'],
  'How was the food?':['餐點味道如何？','O que achou da comida?','餐品味道如何？'],
  'Rate the store to help others':['評價餐廳，幫助其他用戶','Avalie o restaurante para ajudar outras pessoas','评价餐厅，帮助其他用户'],
  'Common issues':['常見問題','Problemas comuns','常见问题'],
  'Report Item Issue':['回報商品問題','Relatar problema com item','反馈商品问题'],
  'Issue recorded':['已記錄問題','Problema registrado','已记录问题'],
  'Others':['其他','Outro valor','其他'],
  'Tip Hassan':['給 Hassan 小費','Dar gorjeta a Hassan','给 Hassan 小费'],
  'Tip confirmed':['已確認小費','Gorjeta confirmada','已确认小费'],
  'Report an item issue or contact your courier below the order summary.':['你可在訂單摘要下方回報商品問題或聯絡外送員。','Relate um problema com um item ou fale com o entregador abaixo do resumo do pedido.','你可在订单摘要下方反馈商品问题或联系骑手。'],
  'Use Edit address or Send reminders below the map.':['你可在地圖下方修改地址或催單。','Use Editar endereço ou Enviar lembrete abaixo do mapa.','你可在地图下方修改地址或催单。'],
  'Address book':['地址簿','Endereços','地址簿'],
  'My favorites':['我的收藏','Meus favoritos','我的收藏'],
  'Settings':['設定','Configurações','设置'],
  'Scan':['掃描','Escanear','扫描'],
  'Customer service':['客戶服務','Atendimento','客服'],
  'Wallet':['錢包','Carteira','钱包'],
  '9 Vouchers':['9 張優惠券','9 cupons','9 张优惠券'],
  'Refer & Earn 30% off':['邀請好友享 7 折','Indique e ganhe 30% de desconto','邀请好友享 7 折'],
  'Rewards for friends too':['好友也可獲得獎賞','Seus amigos também ganham','好友也可获得奖赏'],
  'Closed · Opens at 10:30 AM':['已休息 · 上午 10:30 開門','Fechado · Abre às 10h30','已休息 · 上午 10:30 开门'],
  'Latest offer':['最新優惠','Oferta atual','最新优惠']
};

const dishes = {
  'Prawn Skewers':['烤蝦串','Espetinhos de camarão','烤虾串'],
  'Grilled Salmon Skewers':['烤三文魚串','Espetinhos de salmão grelhado','烤三文鱼串'],
  'Spiced Lentil Curry & Jeera Rice':['香料扁豆咖喱配孜然飯','Curry de lentilha com arroz de cominho','香料扁豆咖喱配孜然饭'],
  'Butter Stuffed Paratha':['牛油印度夾餅','Paratha recheado com manteiga','黄油印度夹饼'],
  'Chicken Biryani':['印度香料雞飯','Biryani de frango','印度香料鸡饭'],
  'Chickpea Masala':['香料鷹嘴豆咖喱','Curry de grão-de-bico','香料鹰嘴豆咖喱'],
  'Fanta Orange':['芬達橙味汽水','Fanta Laranja','芬达橙味汽水'],
  'Caffè Latte':['鮮奶咖啡','Café latte','拿铁咖啡'],
  'Iced Green Tea & Lemonade':['冰凍檸檬綠茶','Chá verde gelado com limonada','冰柠檬绿茶'],
  'Triple Pizza Deal':['三款薄餅套餐','Combo de 3 pizzas','三份披萨套餐'],
  'Double Deal':['雙人薄餅套餐','Combo de 2 pizzas','双人披萨套餐'],
  'Spicy Chicken Ranch':['辣雞肉牧場醬薄餅','Pizza de frango picante com molho ranch','辣鸡肉牧场酱披萨'],
  'Steakhouse Burger Meal Large Size + Apple Pie':['大份牛肉漢堡套餐配蘋果批','Combo grande Steakhouse com torta de maçã','大份牛肉汉堡套餐配苹果派'],
  'Double Cheeseburger':['雙層芝士漢堡','Cheeseburger duplo','双层芝士汉堡'],
  'Spicy Chicken Burger':['辣雞漢堡','Hambúrguer de frango picante','辣鸡汉堡'],
  'BBQ Bacon Burger':['燒烤醬煙肉漢堡','Hambúrguer de bacon com barbecue','烧烤酱培根汉堡'],
  'Classic Cheeseburger':['經典芝士漢堡','Cheeseburger clássico','经典芝士汉堡'],
  'Grilled Chicken Burger':['烤雞漢堡','Hambúrguer de frango grelhado','烤鸡汉堡'],
  'BBQ Beef Burger':['燒烤醬牛肉漢堡','Hambúrguer bovino com barbecue','烧烤酱牛肉汉堡'],
  'BBQ Burger':['燒烤醬漢堡','Hambúrguer com barbecue','烧烤酱汉堡'],
  'Cheeseburger':['芝士漢堡','Cheeseburger','芝士汉堡'],
  'French Fries':['薯條','Batata frita','薯条'],
  'Curly Fries':['扭扭薯條','Batata frita em espiral','螺旋薯条'],
  'Apple Pie':['蘋果批','Torta de maçã','苹果派'],
  'Coca Cola':['可口可樂','Coca-Cola','可口可乐'],
  'Coca Cola Zero':['無糖可口可樂','Coca-Cola Zero','无糖可口可乐'],
  'Sprite':['雪碧','Sprite','雪碧'],
  'Coca Orange':['橙味汽水','Refrigerante de laranja','橙味汽水'],
  'Potato Wedges':['薯角','Batata rústica','薯角'],
  'Orange Soda':['橙味汽水','Refrigerante de laranja','橙味汽水'],
  'Strawberry Soda':['士多啤梨汽水','Refrigerante de morango','草莓汽水'],
  'Small Water':['小瓶裝水','Água pequena','小瓶装水'],
  'Mango Cooler':['芒果特飲','Refresco de manga','芒果特饮'],
  'Strawberry Cooler':['士多啤梨特飲','Refresco de morango','草莓特饮'],
  'Passion Fruit Cooler':['熱情果特飲','Refresco de maracujá','百香果特饮'],
  'Caramel Milkshake':['焦糖奶昔','Milk-shake de caramelo','焦糖奶昔'],
  'Chocolate Milkshake':['朱古力奶昔','Milk-shake de chocolate','巧克力奶昔'],
  'Vanilla Milkshake':['雲呢拿奶昔','Milk-shake de baunilha','香草奶昔'],
  'Strawberry Milkshake':['士多啤梨奶昔','Milk-shake de morango','草莓奶昔'],
  'Chicken Shawarma':['烤雞沙威瑪卷','Shawarma de frango','烤鸡沙威玛卷'],
  'Beef Kebab':['烤牛肉串','Kebab de carne','烤牛肉串'],
  'Butter Paratha':['牛油印度薄餅','Paratha com manteiga','黄油印度薄饼'],
  'Creamy Pasta':['忌廉意粉','Massa ao molho cremoso','奶油意面'],
  'Stuffed Mushrooms':['焗釀蘑菇','Cogumelos recheados','焗酿蘑菇'],
  'Mushroom Bites':['香草釀蘑菇','Cogumelos com ervas','香草酿蘑菇'],
  'Mango Cake':['芒果蛋糕','Bolo de manga','芒果蛋糕'],
  'Chocolate Cake':['朱古力蛋糕','Bolo de chocolate','巧克力蛋糕'],
  'Vanilla Ice Cream':['雲呢拿雪糕','Sorvete de baunilha','香草冰淇淋'],
  'Rice Noodles':['米粉','Macarrão de arroz','米粉'],
  'Chilli Noodles':['辣椒炒麵','Macarrão com pimenta','辣椒炒面'],
  'Chicken Rice':['雞肉飯','Arroz com frango','鸡肉饭'],
  'Mango Shakes':['芒果奶昔','Milk-shake de manga','芒果奶昔'],
  'Mango Shake':['芒果奶昔','Milk-shake de manga','芒果奶昔'],
  'Pepperoni Pizza':['辣肉腸薄餅','Pizza de pepperoni','辣香肠披萨'],
  'Margherita':['瑪格麗塔薄餅','Pizza marguerita','玛格丽塔披萨'],
  'Garlic Bread':['蒜蓉包','Pão de alho','蒜蓉包'],
  'Penne Pink Sauce':['粉紅醬長通粉','Penne ao molho rosé','粉红酱长通粉'],
  'Pumpkin cold brew':['南瓜冷萃咖啡','Café gelado de abóbora','南瓜冷萃咖啡'],
  'Arabic coffee':['阿拉伯咖啡','Café árabe','阿拉伯咖啡'],
  'Lotus Cheese Cake':['Lotus 焦糖脆餅芝士蛋糕','Cheesecake de Lotus','Lotus 焦糖脆饼芝士蛋糕'],
  'Classic Luqaimat':['經典阿拉伯炸甜球','Luqaimat tradicional','经典阿拉伯炸甜球'],
  'Keeta Exclusive Combo':['Keeta 獨家套餐','Combo exclusivo Keeta','Keeta 独家套餐'],
  'All English Wrap':['英式早餐卷','Wrap de café da manhã inglês','英式早餐卷'],
  'Fatia Café com chocolate meio amargo':['咖啡黑朱古力蛋糕切件','Fatia de bolo de café com chocolate meio amargo','咖啡黑巧克力蛋糕切片'],
  'Mini Brigadeiro':['迷你巴西朱古力球','Mini brigadeiro','迷你巴西巧克力球'],
  'Café da Manhã Clássico':['經典早餐','Café da manhã clássico','经典早餐'],
  'Iced Coffee':['凍咖啡','Café gelado','冰咖啡'],
  'Feijoada individual Para 2 Pessoas (Embalagem Selada)':['巴西黑豆燉肉（兩人份，密封包裝）','Feijoada para 2 pessoas (embalagem lacrada)','巴西黑豆炖肉（两人份，密封包装）'],
  'Fanis Salad':['Fanis 沙律','Salada Fanis','Fanis 沙拉'],
  'Coxinhas recheadas':['巴西炸雞肉球','Coxinhas recheadas','巴西炸鸡肉球'],
  'Japanese Noodles':['日式麵條','Macarrão japonês','日式面条'],
  'Healthy Salad':['健康沙律','Salada saudável','健康沙拉'],
  'Spring Rolls':['春卷','Rolinhos primavera','春卷'],
  'Spicy Hot Pot':['麻辣火鍋','Hot pot picante','麻辣火锅'],
  'Coffee slice with dark chocolate':['咖啡黑朱古力蛋糕切件','Fatia de bolo de café com chocolate amargo','咖啡黑巧克力蛋糕切片'],
  'Classic Breakfast':['經典早餐','Café da manhã clássico','经典早餐'],
  'Individual Feijoada':['巴西黑豆燉肉（一人份）','Feijoada individual','巴西黑豆炖肉（一人份）'],
  'Sour and Spicy Fish':['酸辣魚','Peixe agridoce e picante','酸辣鱼'],
  'Sour and Spicy Fish Rice Combo':['酸辣魚飯套餐','Combo de peixe picante com arroz','酸辣鱼饭套餐'],
  'Sour and Spicy Fish Roti...':['酸辣魚配薄餅…','Peixe picante com roti…','酸辣鱼配薄饼…'],
  'Classic Pepperoni Pizza':['經典辣肉腸薄餅','Pizza clássica de pepperoni','经典辣香肠披萨'],
  'Garden Vegetable Pizza':['田園蔬菜薄餅','Pizza de legumes','田园蔬菜披萨'],
  'Fresh Basil Margherita':['鮮羅勒瑪格麗塔薄餅','Marguerita com manjericão fresco','鲜罗勒玛格丽塔披萨'],
  'Pesto Shrimp & Zucchini Pizza':['青醬蝦仁翠玉瓜薄餅','Pizza de camarão e abobrinha ao pesto','青酱虾仁西葫芦披萨'],
  'Pear & Gorgonzola Pizza':['梨子藍芝士薄餅','Pizza de pera com gorgonzola','梨子蓝芝士披萨'],
  'Classic Cheese Pizza':['經典芝士薄餅','Pizza clássica de queijo','经典芝士披萨'],
  'Pizza menu':['薄餅餐單','Cardápio de pizzas','披萨菜单'],
  'Crust':['餅底','Massa','饼底'],
  'Choose pizza crust':['選擇餅底','Escolha a massa','选择饼底'],
  'Close crust selection':['關閉餅底選擇','Fechar seleção de massa','关闭饼底选择'],
  'Choose 1st pizza':['選擇第一款薄餅','Escolha a 1ª pizza','选择第一款披萨'],
  'Choose 2nd pizza':['選擇第二款薄餅','Escolha a 2ª pizza','选择第二款披萨'],
  'Choose 3rd pizza':['選擇第三款薄餅','Escolha a 3ª pizza','选择第三款披萨'],
  'Choose first pizza':['選擇第一款薄餅','Escolha a primeira pizza','选择第一款披萨'],
  'Choose second pizza':['選擇第二款薄餅','Escolha a segunda pizza','选择第二款披萨'],
  'Choose third pizza':['選擇第三款薄餅','Escolha a terceira pizza','选择第三款披萨'],
  'Selected Drink x 2':['選擇兩款飲品','Escolha 2 bebidas','选择两杯饮料'],
  'Frequently ordered together':['常見配搭','Peça também','热门搭配'],
  'Two signature pizzas':['兩款招牌薄餅','Duas pizzas especiais','两款招牌披萨'],
  'Two small pizzas and two drinks · Extra crusts and sides priced separately':['兩個細薄餅及兩杯飲品 · 指定餅底及小食另收費','Duas pizzas pequenas e duas bebidas. Algumas massas e acompanhamentos têm custo extra.','两个小份披萨及两杯饮料 · 部分饼底和小吃需另付费'],
  'Three small pizzas · Extra crusts and sides priced separately':['三個細薄餅 · 指定餅底及小食另收費','Três pizzas pequenas. Algumas massas e acompanhamentos têm custo extra.','三个小份披萨 · 部分饼底和小吃需另付费'],
  'Toppings and Pizza Drizzle':['配料及醬汁','Ingredientes e molhos','配料及酱汁'],
  'Pan':['厚餅底','Massa pan','厚底'],
  'Pan®':['厚餅底 Pan®','Massa Pan®','厚饼底 Pan®'],
  'Thin N Crispy':['香脆薄餅底','Massa fina e crocante','香脆薄底'],
  'Crunchy Thin Crust':['香脆薄餅底','Massa fina e crocante','香脆薄底'],
  'Handcrafted Sourdough':['手製酸種餅底','Massa artesanal de fermentação natural','手工酸种饼底'],
  'Stuffed Crust':['夾心餅邊','Borda recheada','夹心饼边'],
  'Golden Crust™':['金黃餅邊','Borda dourada','金黄饼边'],
  'Sliced Mushrooms':['蘑菇片','Cogumelos fatiados','蘑菇片'],
  'Grilled Chicken':['烤雞肉','Frango grelhado','烤鸡肉'],
  'Fresh Cut Tomatoes':['鮮番茄片','Tomate fresco fatiado','鲜番茄片'],
  'Green Jalapeño Peppers':['墨西哥青辣椒','Pimenta jalapeño verde','墨西哥青辣椒'],
  'Mozzarella Cheese':['水牛芝士','Queijo mussarela','马苏里拉芝士'],
  'Peri Peri Drizzle':['香辣醬','Molho piri-piri','香辣酱'],
  'Sliced Jalapenos-S':['墨西哥辣椒片','Jalapeños fatiados','墨西哥辣椒片'],
  'Fresh Cut Onions':['鮮洋葱','Cebola fresca','鲜洋葱'],
  'Mozzarella':['水牛芝士','Mussarela','马苏里拉芝士'],
  'Tomatoes':['番茄','Tomates','番茄'],
  'Mushrooms':['蘑菇','Cogumelos','蘑菇'],
  'Fresh Garlic':['鮮蒜','Alho fresco','鲜蒜'],
  'Pizza Sauce':['薄餅醬','Molho de pizza','披萨酱'],
  'Triple Coriander Max Pizza with Honey & Coriander DIP':['三重芫荽薄餅配蜜糖芫荽醬','Pizza de coentro triplo com molho de mel e coentro','三重香菜披萨配蜂蜜香菜酱'],
  'Hot Honey Lemon & Pepperoni':['辣蜜檸檬辣肉腸薄餅','Pepperoni com limão e mel picante','辣蜜柠檬辣香肠披萨'],
  'Handmade Pesto Chicken Pizza':['手製青醬雞肉薄餅','Pizza artesanal de frango com pesto','手制青酱鸡肉披萨'],
  'Bulgogi Pizza':['韓式烤牛肉薄餅','Pizza de carne coreana','韩式烤牛肉披萨'],
  'Hawaiian Paradise':['夏威夷薄餅','Pizza havaiana','夏威夷披萨'],
  'Cheese Mania':['芝士盛宴薄餅','Pizza de queijos','芝士盛宴披萨'],
  'Italian Pepperoni':['意式辣肉腸薄餅','Pepperoni italiano','意式辣香肠披萨'],
  'Italian Delight':['意大利風味薄餅','Pizza italiana','意大利风味披萨'],
  'Thousand Island Seafood':['千島海鮮薄餅','Frutos do mar com molho rosé','千岛海鲜披萨'],
  'Supreme':['至尊薄餅','Suprema','至尊披萨'],
  'Meat Lover Supreme':['至尊肉食薄餅','Suprema de carnes','至尊肉食披萨'],
  'Green Supreme':['至尊蔬菜薄餅','Suprema de legumes','至尊蔬菜披萨'],
  'Seafood Supreme':['至尊海鮮薄餅','Suprema de frutos do mar','至尊海鲜披萨'],
  'Aka-Gold Passion Fruit Four Seasons Oolong':['熱情果四季烏龍','Chá oolong com maracujá','百香果四季乌龙'],
  'Iced Peach Oolong Tea with Milk Cap':['凍蜜桃烏龍奶蓋茶','Chá oolong gelado de pêssego com espuma de leite','冰蜜桃乌龙奶盖茶'],
  'Peach Oolong Tea with Milk Cap':['蜜桃烏龍奶蓋茶','Chá oolong de pêssego com espuma de leite','蜜桃乌龙奶盖茶'],
  'Iced Peach Oolong Tea':['凍蜜桃烏龍茶','Chá oolong gelado de pêssego','冰蜜桃乌龙茶'],
  'Creamy Chicken Mushroom Soup':['忌廉雞肉蘑菇湯','Sopa cremosa de frango e cogumelos','奶油鸡肉蘑菇汤'],
  'Nestea Lemon Tea 250ml':['雀巢檸檬茶 250 毫升','Chá de limão Nestea 250 ml','雀巢柠檬茶 250 毫升'],
  'Authentic Tea House Dahongpao Oolong Tea (No Sugar) 250ml':['淳茶舍大紅袍烏龍茶（無糖）250 毫升','Chá oolong Dahongpao sem açúcar 250 ml','淳茶舍大红袍乌龙茶（无糖）250 毫升'],
  'Authentic Tea House Yinhao Jasmine Green Tea (No Sugar) 250ml':['淳茶舍銀毫茉莉綠茶（無糖）250 毫升','Chá verde de jasmim sem açúcar 250 ml','淳茶舍银毫茉莉绿茶（无糖）250 毫升'],
  'Healthworks Sugarcane Ri and Sea Coconut Drink 250ml':['健康工房蔗汁海底椰 250 毫升','Bebida de cana e coco 250 ml','健康工房蔗汁海底椰 250 毫升'],
  'Bonaqua Mineral Water 500ml':['飛雪礦泉水 500 毫升','Água mineral Bonaqua 500 ml','飞雪矿泉水 500 毫升'],
  'Soda Water (330ml)':['梳打水 330 毫升','Água com gás 330 ml','苏打水 330 毫升'],
  'French Fries with Truffle':['松露薯條','Batata frita com trufa','松露薯条'],
  'Signature Garlic Bread':['招牌蒜蓉包','Pão de alho especial','招牌蒜蓉包'],
  'American BBQ Chicken Wing (8 pcs)':['美式燒烤雞翼（8 隻）','Asas de frango ao barbecue (8 unidades)','美式烧烤鸡翅（8 只）'],
  'Fanta Laranja 600ml':['芬達橙味汽水 600 毫升','Fanta Laranja 600 ml','芬达橙味汽水 600 毫升']
};

const descriptions = {
  'Tandoori prawns with lime and coriander':['印度烤蝦配青檸及芫荽','Camarão tandoori com limão e coentro','印度烤虾配青柠及香菜'],
  'Chargrilled salmon with fresh mint chutney':['炭烤三文魚配鮮薄荷醬','Salmão grelhado com molho de hortelã','炭烤三文鱼配鲜薄荷酱'],
  'Yellow lentils, cumin rice and fresh coriander':['黃扁豆、孜然飯及鮮芫荽','Lentilha amarela, arroz com cominho e coentro fresco','黄扁豆、孜然饭及鲜香菜'],
  'Flaky flatbread with melted butter':['香脆薄餅配融化牛油','Pão folhado com manteiga derretida','香脆薄饼配融化黄油'],
  'Saffron rice with marinated chicken':['番紅花飯配醃製雞肉','Arroz com açafrão e frango marinado','藏红花饭配腌制鸡肉'],
  'Chickpeas simmered in tomato and ginger':['番茄薑汁燴鷹嘴豆','Grão-de-bico cozido com tomate e gengibre','番茄姜汁烩鹰嘴豆'],
  'Chilled orange soda':['凍橙味汽水','Refrigerante de laranja gelado','冰橙味汽水'],
  'Espresso with steamed milk and a delicate layer of foam.':['濃縮咖啡配熱鮮奶及細滑奶泡。','Espresso com leite vaporizado e uma fina camada de espuma.','浓缩咖啡配热鲜奶及细滑奶泡。'],
  'Delicious Teavana green tea mixed with still lemonade and hand-shaken with ice. Allergens- NA':['Teavana 綠茶加入檸檬水及冰塊，手搖調製。未提供致敏原資料。','Chá verde Teavana com limonada sem gás, batido à mão com gelo. Informações sobre alergênicos indisponíveis.','Teavana 绿茶加入柠檬水和冰块，手摇调制。未提供过敏原信息。'],
  'Beef patty, cheddar, pickles and house sauce':['牛肉漢堡扒、車打芝士、酸瓜及秘製醬汁','Carne bovina, cheddar, picles e molho da casa','牛肉饼、切达芝士、酸黄瓜及秘制酱汁'],
  'Burger, fries, drink and apple pie':['漢堡、薯條、飲品及蘋果批','Hambúrguer, batata frita, bebida e torta de maçã','汉堡、薯条、饮料及苹果派'],
  'Grilled chicken, lettuce and tomato':['烤雞肉、生菜及番茄','Frango grelhado, alface e tomate','烤鸡肉、生菜及番茄'],
  'Beef patty, onions and BBQ sauce':['牛肉漢堡扒、洋葱及燒烤醬','Carne bovina, cebola e molho barbecue','牛肉饼、洋葱及烧烤酱'],
  'Classic salted fries':['經典鹽味薯條','Batata frita com sal','经典原味薯条'],
  'Seasoned curly fries':['香料扭扭薯條','Batata em espiral temperada','香料螺旋薯条'],
  'Warm apple filling':['暖蘋果餡','Recheio de maçã quentinho','温热苹果馅'],
  'A classic cheeseburger, large fries, a drink and an apple pie.':['經典芝士漢堡、大薯條、飲品及蘋果批。','Cheeseburger clássico, batata frita grande, bebida e torta de maçã.','经典芝士汉堡、大薯条、饮料及苹果派。'],
  'Freshly baked pizza':['新鮮出爐的薄餅','Pizza assada na hora','新鲜出炉的披萨'],
  'Enjoy the best of both worlds with our Half & Half Pizza, two flavors on one pizza, made just the way you like it.':['雙拼薄餅，一個薄餅享受兩款口味。','Pizza meio a meio com dois sabores na mesma pizza.','双拼披萨，一次尝到两种口味。'],
  'Grilled chicken, garlic sauce and pickles wrapped in toasted flatbread.':['烤薄餅包裹烤雞肉、蒜蓉醬及酸瓜。','Frango grelhado, molho de alho e picles no pão sírio tostado.','烤薄饼包裹烤鸡肉、蒜蓉酱及酸黄瓜。'],
  'Chargrilled beef skewers with fresh tomatoes and herbs.':['炭烤牛肉串配鮮番茄及香草。','Espetinhos de carne na brasa com tomate fresco e ervas.','炭烤牛肉串配鲜番茄及香草。'],
  'Fragrant basmati rice with chicken and spices.':['印度香米配雞肉及香料。','Arroz basmati com frango e especiarias.','印度香米配鸡肉及香料。'],
  'Flaky flatbread brushed with butter and served warm.':['香脆薄餅塗上牛油，趁熱享用。','Pão folhado com manteiga servido quente.','香脆薄饼涂上黄油，趁热享用。'],
  'Pasta tossed in a creamy sauce with herbs and parmesan.':['意粉配忌廉醬、香草及巴馬臣芝士。','Massa ao molho cremoso com ervas e parmesão.','意面配奶油酱、香草及帕玛森芝士。'],
  'Grilled beef, barbecue sauce, lettuce and tomato on a toasted bun.':['烘烤麵包夾烤牛肉、燒烤醬、生菜及番茄。','Carne grelhada, barbecue, alface e tomate no pão tostado.','烘烤面包夹烤牛肉、烧烤酱、生菜及番茄。'],
  'Grilled beef with melted cheese, lettuce and tomato.':['烤牛肉配融化芝士、生菜及番茄。','Carne grelhada com queijo derretido, alface e tomate.','烤牛肉配融化芝士、生菜及番茄。'],
  'Grilled beef with cheese, pickles and a toasted bun.':['烘烤麵包夾烤牛肉、芝士及酸瓜。','Carne grelhada com queijo e picles no pão tostado.','烘烤面包夹烤牛肉、芝士及酸黄瓜。'],
  'Roasted mushrooms with a savory herb filling.':['香草餡焗蘑菇。','Cogumelos assados e recheados com ervas.','香草馅焗蘑菇。'],
  'Golden potatoes with a light sprinkling of salt.':['金黃薯條，灑上少許鹽。','Batatas douradas com uma pitada de sal.','金黄薯条，洒上少许盐。'],
  'Soft sponge cake with mango and cream.':['鬆軟海綿蛋糕配芒果及忌廉。','Pão de ló macio com manga e creme.','松软海绵蛋糕配芒果及奶油。'],
  'Rich chocolate sponge with a smooth chocolate topping.':['濃郁朱古力蛋糕配幼滑朱古力醬。','Bolo de chocolate com cobertura cremosa de chocolate.','浓郁巧克力蛋糕配细腻巧克力酱。'],
  'Creamy vanilla ice cream served chilled.':['幼滑雲呢拿雪糕。','Sorvete cremoso de baunilha.','细腻香草冰淇淋。'],
  'Warm apple filling in a crisp pastry crust.':['酥脆批皮包裹暖蘋果餡。','Massa crocante com recheio de maçã quentinho.','酥脆派皮包裹温热的苹果馅。'],
  'Rice noodles with vegetables and a savory sauce.':['米粉配蔬菜及惹味醬汁。','Macarrão de arroz com legumes e molho temperado.','米粉配蔬菜及特制酱汁。'],
  'Stir-fried noodles with vegetables and chilli.':['蔬菜辣椒炒麵。','Macarrão salteado com legumes e pimenta.','蔬菜辣椒炒面。'],
  'Steamed rice served with seasoned chicken.':['白飯配調味雞肉。','Arroz cozido no vapor com frango temperado.','白饭配调味鸡肉。'],
  'A chilled blend of mango and milk.':['芒果鮮奶特飲。','Bebida gelada de manga com leite.','芒果鲜奶特饮。'],
  'Finely shaved ice with a sweet fruit topping.':['幼細刨冰配甜水果。','Raspadinha com cobertura de frutas.','细腻刨冰配水果。'],
  'Eggs cooked in a lightly spiced tomato and pepper sauce.':['雞蛋以微辣番茄甜椒醬燴煮。','Ovos cozidos em molho de tomate e pimentão com especiarias.','鸡蛋以微辣番茄甜椒酱烩煮。'],
  'Tomato sauce, mozzarella and pepperoni on a baked crust.':['焗薄餅配番茄醬、水牛芝士及辣肉腸。','Massa assada com molho de tomate, mussarela e pepperoni.','焗披萨配番茄酱、马苏里拉芝士及辣香肠。'],
  'Tomato, mozzarella and fresh basil.':['番茄、水牛芝士及鮮羅勒。','Tomate, mussarela e manjericão fresco.','番茄、马苏里拉芝士及鲜罗勒。'],
  'Toasted bread with garlic butter.':['烘烤麵包配蒜蓉牛油。','Pão tostado com manteiga de alho.','烘烤面包配蒜蓉黄油。'],
  'Chilled cola · 330 ml':['凍可樂 · 330 毫升','Refrigerante de cola gelado · 330 ml','冰可乐 · 330 毫升'],
  'Lemon-lime soda · 330 ml':['檸檬青檸汽水 · 330 毫升','Refrigerante de limão · 330 ml','柠檬青柠汽水 · 330 毫升'],
  'Orange soda · 330 ml':['橙味汽水 · 330 毫升','Refrigerante de laranja · 330 ml','橙味汽水 · 330 毫升'],
  'Milk chocolate · 100 g':['牛奶朱古力 · 100 克','Chocolate ao leite · 100 g','牛奶巧克力 · 100 克']
};

const copy = {...labels, ...dishes, ...descriptions,
  'Submit':['提交','Enviar','提交'],
  'Demo chat':['示範對話','Conversa de demonstração','示范对话'],
  'Demo':['示範','Demonstração','示范'],
  'Demo call':['示範通話','Ligação de demonstração','示范通话'],
  'Restaurant':['餐廳','Restaurante','餐厅'],
  'Courier':['外送員','Entregador','骑手'],
  '50+ ordered recently':['最近已售逾 50 份','Mais de 50 pedidos recentes','近期已售 50 多份'],
  '25% off selected pizzas':['指定薄餅 7.5 折','25% de desconto em pizzas selecionadas','指定披萨 7.5 折'],
  '50% off selected drinks':['指定飲品半價','50% de desconto em bebidas selecionadas','指定饮料半价'],
  '25% off select':['指定商品 7.5 折','25% em itens selecionados','指定商品 7.5 折'],
  'EID Edition, Free Delivery, 50% off':['開齋節優惠，免運費，半價','Especial de Eid, entrega grátis e 50% de desconto','开斋节优惠，免配送费，半价'],
  'EID Meals, Order now, 60% off':['開齋節套餐，立即下單，4 折','Refeições de Eid, peça agora com 60% de desconto','开斋节套餐，立即下单，4 折'],
  '20% off, minimum order R$ 250, browse restaurants':['滿 R$ 250 享 8 折，瀏覽餐廳','20% de desconto em pedidos a partir de R$ 250. Ver restaurantes','满 R$ 250 享 8 折，浏览餐厅'],
  'Abertura da Copa do Mundo':['世界盃開幕','Abertura da Copa do Mundo','世界杯开幕'],
  'Novas lojas selecionadas':['精選新店','Novas lojas selecionadas','精选新店'],
  'Add Club':['加入 Club','Adesão ao Club','加入 Club'],
  'Remove Club':['取消加入 Club','Remover adesão ao Club','取消加入 Club'],
  'Add voucher pack':['購買優惠券套裝','Comprar pacote de cupons','购买券包'],
  'Remove voucher pack':['取消購買優惠券套裝','Remover pacote de cupons','取消购买券包']
};

function localized(original, hk, pt, cn = hk) {
  if (language === 'zh-CN') return cn;
  if (language === 'zh-HK') return hk;
  return language === 'pt-BR' ? pt : original;
}

function translateLabel(source) {
  if (language === 'en' || !source) return source;
  const value = source.trim();
  const variants = copy[value];
  if (Array.isArray(variants)) return localized(source, ...variants);
  const choose = (...variants) => localized(source, ...variants);
  const product = value.match(/^(.+), ((?:QR|KD|R\$|\$)\s*[\d.,]+)$/);
  if (product) return translateLabel(product[1]) + choose('，', ', ') + product[2];
  let match = value.match(/^(\d+)% off (Visa )?voucher (applied|available)$/);
  if (match) {
    const [,rate,brand,status] = match;
    const discount = 100 - Number(rate);
    const coupon = (brand || '') + discount / 10 + ' 折券';
    return choose((status === 'applied' ? '已使用 ' : '可使用 ') + coupon, 'Cupom ' + (brand || '') + 'de ' + rate + '% ' + (status === 'applied' ? 'aplicado' : 'disponível'));
  }
  match = value.match(/^(?:Up to |Até )?(\d+)% off(?: (.+))?$/i);
  if (match) {
    const [,rate, minimum] = match;
    const max = /^(?:Up to|Até)/i.test(value);
    const discount = 100 - Number(rate);
    const folds = discount / 10;
    const zh = (max ? '低至 ' : '') + folds + ' 折';
    const pt = (max ? 'Até ' : '') + rate + '% de desconto';
    return minimum ? choose('滿 ' + minimum.replace(/\+$/, '') + ' 享 ' + zh, pt + ' a partir de ' + minimum.replace(/\+$/, ''), '满 ' + minimum.replace(/\+$/, '') + ' 享 ' + zh) : choose(zh, pt);
  }
  match = value.match(/^Up to (.+)$/);
  if (match) return choose('最多減 ' + match[1], 'Até ' + match[1] + ' de desconto', '最多减 ' + match[1]);
  match = value.match(/^Min\. order (.+)$/);
  if (match) return choose('最低消費 ' + match[1], 'Pedido mín. ' + match[1], '最低消费 ' + match[1]);
  match = value.match(/^(.+?) · Free at (.+?)(?: · (.+))?$/);
  if (match) {
    const [,fee,threshold,details] = match;
    const offer = choose('滿 ' + threshold + ' 免運費', 'Grátis a partir de ' + threshold, '满 ' + threshold + ' 免配送费');
    return fee + ' · ' + offer + (details ? ' · ' + translateLabel(details) : '');
  }
  match = value.match(/^(.+?) delivery$/);
  if (match) return choose('運費 ' + match[1], 'Entrega ' + match[1], '配送费 ' + match[1]);
  match = value.match(/^(\d+) (items|stars)$/);
  if (match) return choose(match[1] + (match[2] === 'items' ? ' 件' : ' 星'), match[1] + (match[2] === 'items' ? ' itens' : ' estrelas'));
  if (value.includes(', ') && value.split(', ').every(part => copy[part] || /^\d+ × /.test(part))) {
    return value.split(', ').map(translateLabel).join(choose('、', ', '));
  }
  match = value.match(/^(\d+) × (.+)$/);
  if (match) return match[1] + ' × ' + translateLabel(match[2]);
  match = value.match(/^(?:Est\. arrival|Est arrival) (.+)$/);
  if (match) return choose('預計送達 ' + match[1], 'Previsão de entrega ' + match[1], '预计送达 ' + match[1]);
  match = value.match(/^Looking good \((\d+)s\)$/);
  if (match) return choose('確認訂單（' + match[1] + ' 秒）', 'Confirmar (' + match[1] + 's)', '确认订单（' + match[1] + ' 秒）');
  match = value.match(/^(.+?) (?:off )?voucher applied$/);
  if (match) return choose('已使用優惠券，減 ' + match[1], 'Cupom aplicado: ' + match[1] + ' de desconto', '已使用优惠券，减 ' + match[1]);
  match = value.match(/^(.+) off available at checkout$/);
  if (match) return choose('結帳時可減 ' + match[1], 'Desconto de ' + match[1] + ' ao finalizar', '结算时可减 ' + match[1]);
  if (value.startsWith('Add ') && value.endsWith(' for')) return choose('再加 ' + value.slice(4,-4) + ' 即享', 'Faltam ' + value.slice(4,-4) + ' para');
  match = value.match(/^(Increase|Decrease|Remove|More|Add) (.+)$/);
  if (match && !value.includes(' to get') && !value.includes(' for ')) {
    const actions = {Add:['加購','Adicionar','加购'], Increase:['增加','Aumentar'], Decrease:['減少','Diminuir','减少'], Remove:['移除','Remover'], More:['更多','Mais']};
    return choose(...actions[match[1]]) + ' ' + translateLabel(match[2]);
  }
  match = value.match(/^Cart \((\d+)\)$/);
  if (match) return translateLabel('Cart') + ' (' + match[1] + ')';
  match = value.match(/^Delivery code (\d+)$/);
  if (match) return translateLabel('Delivery code') + ' ' + match[1];
  match = value.match(/^Select 2 · (.+)$/);
  if (match) return translateLabel('Select 2') + ' · ' + match[1];
  match = value.match(/^(.+?) · (.+)$/);
  if (match) return translateLabel(match[1]) + ' · ' + translateLabel(match[2]);
  if (value.startsWith('Club savings ')) return choose('會員已慳 ' + value.slice(13), 'Economia com o Club ' + value.slice(13), '会员已省 ' + value.slice(13));
  match = value.match(/^Save (extra )?(.+?) with Club$/);
  if (match) return choose('加入 Club 可再慳 ' + match[2], 'Economize mais ' + match[2] + ' com o Club', '加入 Club 可再省 ' + match[2]);
  if (value.startsWith('5 coupons: 1 for now, 4 for later. ')) {
    const parts = value.match(/later\. (.+) for the pack\. (.+) off this order\./);
    if (parts) return choose('優惠券套裝售價 ' + parts[1] + '，共 5 張。今單使用 1 張減 ' + parts[2] + '，其餘 4 張留待下次。', 'Pacote de 5 cupons por ' + parts[1] + '. Use 1 neste pedido para economizar ' + parts[2] + ' e guarde 4 para depois.', '券包售价 ' + parts[1] + '，共 5 张。本单使用 1 张减 ' + parts[2] + '，其余 4 张下次使用。');
  }
  if (value.startsWith('Saved ')) return choose('已慳 ' + value.slice(6), 'Economia de ' + value.slice(6), '已省 ' + value.slice(6));
  if (value.startsWith('Extra Club discount ')) return choose('會員額外折扣 ' + value.slice(20), 'Desconto extra do Club ' + value.slice(20), '会员额外优惠 ' + value.slice(20));
  if (value.startsWith('Club fee ')) return translateLabel('Club fee') + ' ' + value.slice(9);
  if (/^Get a .+ voucher if delivered after /.test(value)) {
    const [,amount,deadline] = value.match(/^Get a (.+) voucher if delivered after (.+)\.$/);
    return choose('如在 ' + deadline + ' 後送達，可獲 ' + amount + ' 優惠券。', 'Se a entrega ocorrer após ' + deadline + ', você recebe um cupom de ' + amount + '.', '如在 ' + deadline + ' 后送达，可获 ' + amount + ' 优惠券。');
  }
  if (value.includes(' reminded at ')) {
    const [who,time] = value.split(' reminded at ');
    return choose('已於 ' + time + ' 提醒' + translateLabel(who), translateLabel(who) + ' recebeu um lembrete às ' + time, '已于 ' + time + ' 提醒' + translateLabel(who));
  }
  if (value.startsWith('Motorcycle ')) return choose('電單車', 'Moto', '摩托车') + value.slice(10);
  if (value.endsWith('orders')) return value.replace(/orders$/, choose(' 宗訂單', ' pedidos', ' 笔订单'));
  if (value.endsWith(' min') || /\dmin$/.test(value)) return value.replace(/\s*min$/, choose(' 分鐘', ' min', ' 分钟'));
  if (value === 'min') return choose('分鐘', 'min', '分钟');
  if (value === 'Arrives in') return choose('約', 'Chega em', '约');
  if (value.endsWith(' min ·') || value.includes('min ·')) return value.replace(/\s*min\b/g, choose(' 分鐘', ' min', ' 分钟'));

  if (value.startsWith('Arrived before ') || value.startsWith('Arrived by ')) {
    const time = value.match(/\d{1,2}:\d{2}/)?.[0];
    if (time) return choose('於 ' + time + ' 前送達', 'Entregue até ' + time, '于 ' + time + ' 前送达');
  }
  if (value === 'as') return '';
  if (value === 'as promised' || value === 'promised') return choose('符合送達承諾', 'Dentro do prazo', '符合送达承诺');
  if (value === 'Get' || value === 'Get a') return choose('逾時送達可獲', 'Ganhe um cupom de', '逾时送达可获');
  if (value.startsWith('voucher if ')) return choose('優惠券（' + value.split(' ').at(-1) + ' 後送達）', 'se o pedido chegar após ' + value.split(' ').at(-1), '优惠券（' + value.split(' ').at(-1) + ' 后送达）');

  if (value === 'Up to') return choose('低至', 'Até');
  if (value === 'off') return choose('折', 'de desconto');
  if (value === 'for') return choose('即可享', 'para ter');
  if (value === 'coupon unlocked!') return choose('優惠券已解鎖', 'liberado!', '优惠券已解锁');
  if (value === 'available at checkout') return choose('結帳時可用', 'ao finalizar', '结算时可用');
  if (value === 'You’ve got') return choose('已獲', 'Você ganhou', '已获');
  if (value === 'Free delivery!') return choose('免運費！', 'entrega grátis!', '免配送费！');
  if (value === 'Buy coupon to save') return choose('購買優惠券套裝即慳', 'Compre cupons e economize', '购买券包即省');
  if (value === 'now') return choose('', 'agora');
  if (value === 'with voucher') return choose('（使用優惠券）', 'com cupom', '（使用优惠券）');
  if (value.startsWith('Add ') && value.endsWith(' to get')) return choose('再加 ' + value.slice(4,-7) + ' 即享', 'Faltam ' + value.slice(4,-7) + ' para');
  if (value.startsWith('Add ') && value.includes(' for ')) {
    const [amount,offer] = value.slice(4).split(' for ');
    return choose('再加 ' + amount + ' 即享 ' + translateLabel(offer), 'Faltam ' + amount + ' para ' + translateLabel(offer));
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
    if (parent?.matches('.promo-copy strong') && source.trim() === 'Save') value = localized(source, '即慳', 'Economize', '即省');
    if (parent?.matches('.promo-copy strong') && source.trim() === 'Buy coupon to save') value = localized(source, '購買優惠券套裝即慳', 'Compre o pacote e economize', '购买券包即省');
    if (parent?.matches('.promo-copy strong em, .saving strong em, .promo-strip strong em') && language === 'pt-BR' && source.startsWith('R$ ')) value = source.replace('R$ ', 'R$ ');
    if (parent?.matches('.group > p, .required-heading > p, .crust-group > p') && source.trim() === 'Done') value = localized(source, '已完成', 'Escolha concluída');
    if (parent?.matches('.store .offers strong') && language === 'pt-BR') {
      const offer = source.trim().match(/^(\d+)% off (.+)\+$/);
      if (offer) value = offer[1] + '% OFF a partir de ' + offer[2];
    }
    if (parent?.matches('.promo-copy strong, .saving strong, .promo-strip strong') && source.trim() === 'Free delivery') value = localized(source, '免運費', 'entrega grátis', '免配送费');
    if (parent?.matches('.profile-links em') && language.startsWith('zh-') && source === '50%') value = '5';
    if (parent?.matches('.profile-links small') && language === 'pt-BR' && source.trim() === 'off') value = 'OFF';
    if (parent?.matches('.order-store em') && language === 'pt-BR') value = source.replace(/% off/i, '% OFF');
    if (parent?.matches('.store .identity p') && source.trim().endsWith('Min.')) {
      value = translateLabel(source.trim().slice(0,-4).trim()) + ' ' + translateLabel('Min.');
    }
    if (parent?.matches('.choice span') && source.trim() === 'Medium') value = localized(source, '中辣', 'Picância média');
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
