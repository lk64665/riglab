const $=id=>document.getElementById(id),money=n=>'₹'+Math.round(n).toLocaleString('en-IN')
const icons={
cpu:'M5 5h14v14H5zM9 9h6v6H9zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
gpu:'M2 5h20v13H3V5M6 18v2h10v-2M10 11.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0m9 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
board:'M3 3h18v18H3zM6 6h7v7H6zM16 6v8m2-8v8M6 17h7m-7 2h4',
ram:'M2 6h20v11H2zM5 9v4m4-4v4m5-4v4m5-4v4M5 17v2m4-2v2m5-2v2m5-2v2',
ssd:'M3 6h18v12H3zM6 9h6v6H6zM16 10h2m-2 4h2',
psu:'M14 2 4 14h7l-1 8 10-12h-7z',
fan:'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M10 9C6 2 17 0 16 5l-3 4M15 10c7-4 9 7 4 6l-4-3M14 15c4 7-7 9-6 4l3-4M9 14c-7 4-9-7-4-6l4 3',
tower:'M5 2h14v20H5zM8 6h8M8 9h8M11 17h2',
screen:'M2 4h20v13H2zM12 17v4m-5 0h10',
chev:'m9 5 7 7-7 7',close:'M5 5l14 14M5 19 19 5',save:'M6 3h12v18l-6-4-6 4z',
compare:'M3 5h7v14H3zM14 5h7v14h-7z',reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',check:'M3 12l6 6L21 6',edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
chart:'M3 19V9m6 10V4m6 15v-7m6 7V7',camera:'M3 7h13v11H3zM16 11l5-3v9l-5-3',
desk:'M2 8h20v3H2zM5 11v9m14-9v9',audio:'M3 16v-5a9 9 0 0 1 18 0v5M3 14h4v7H3zm14 0h4v7h-4z',
light:'M9 18h6m-5 3h4M8 15C0 6 10 0 15 4q6 4 1 11',plus:'M12 4v16M4 12h16'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'}
for(let k of ['save','compare','reset','zoom'])$(k).insertAdjacentHTML('afterbegin',icon(k))
const none=['Use existing',0],db={
cpu:['Processor',['Ryzen 5 5600',10200,'AM4',88,110],['Core i5-14400F',16000,'LGA1700',148,135],['Ryzen 5 7500F',15700,'AM5',88,148],['Ryzen 5 7600',19800,'AM5',88,154],['Ryzen 5 9600X',22400,'AM5',88,169],['Ryzen 7 9700X',31900,'AM5',88,180],['Ryzen 7 7800X3D',38500,'AM5',162,207],['Ryzen 7 9800X3D',45900,'AM5',162,236],['Ryzen 9 9950X3D',71900,'AM5',230,240],['Core Ultra 5 245KF',22200,'LGA1851',159,165]],
gpu:['Graphics card',['GeForce RTX 5060',38000,145,8,70,44,550],['RTX 5060 Ti 16GB',61000,180,16,83,54,600],['Radeon RX 9060 XT',46500,160,16,78,50,550],['GeForce RTX 5070',78500,250,12,106,72,650],['Radeon RX 9070',79000,220,16,115,79,650],['Radeon RX 9070 XT',89200,304,16,120,84,750],['GeForce RTX 5070 Ti',109865,300,16,129,88,750],['GeForce RTX 5080',169000,360,16,138,96,850],['GeForce RTX 5090',339000,575,32,193,142,1000]],
board:['Motherboard',['B550 Gaming',9500,'AM4',4],['B760 WiFi DDR5',13900,'LGA1700',5],['B650M Gaming WiFi',10450,'AM5',5],['B850 Gaming X WiFi 6E',19500,'AM5',5],['X870 Aorus Elite',29800,'AM5',5],['Z890 WiFi',25900,'LGA1851',5]],
ram:['Memory',['16GB DDR4',6900,4,16],['32GB DDR4',13900,4,32],['16GB DDR5',17400,5,16],['32GB DDR5 5600',35200,5,32],['32GB DDR5 RGB',37200,5,32],['64GB DDR5 RGB',72900,5,64],['96GB DDR5',103000,5,96]],
ssd:['NVMe storage',['500GB Gen 4',7700],['1TB Kingston NV3',15380],['2TB Gen 4',29400],['4TB Gen 4',55500],['2 × 2TB Gen 4',58800]],
psu:['Power supply',['550W Bronze',4200,550],['650W Bronze',5800,650],['750W Gold',8000,750],['850W Gold',9900,850],['1050W Gold',13500,1050],['1200W Platinum',21000,1200]],
tower:['Case',['Cooler Master Elite 681',5900,4,9],['Antec C5 ARGB',6900,7,10],['Lian Li Vector V100RX',7350,4,9],['Lian Li O11 Vision Compact',12750,0,8],['Corsair Frame 4000D RS',10990,3,10]],
cool:['CPU cooler',['Tower air cooler',2750,0],['DeepCool LD240 ARGB',6800,2],['360mm ARGB liquid',9900,3],['360mm LCD liquid',18400,3]],
fan:['Extra case fans',['No extra fans',0,0],...[1,2,3,4,5,6,7,8].map(n=>[n+' × 120mm ARGB',1199*n,n]),[ '5 × UNI FAN SL-INF',17495,5]],
screen:['Main monitor',['24″ FHD 100Hz',10750,0,100],['MSI 27″ QHD 180Hz',15100,1,180],['Samsung G5 32″ QHD',24900,1,180],['MSI 32″ 4K IPS',39600,2,144],['Legion 27″ 4K OLED',71999,2,240],['Samsung G8 32″ OLED',87948,2,240],['Legion 32″ 4K OLED',76999,2,240]],
second:['Second display',['Lenovo LOQ laptop',0],['No second display',0],['24″ IPS',10750],['MSI 27″ QHD + arm',18100],['32″ UHD + arm',43600]],
camera:['Webcam',[ 'No webcam',0],['Kreo Owl 1080p60',3199],['Logitech C920',8150],['4K USB camera',15500]],
audio:['Audio',none,['Gaming headset',3000],['Headset + USB mic',7800],['Boom mic + headphones',16000]],
desk:['Desk',none,['Basic desk',4500],['Wide desk',8500],['Walnut finish desk',12000],['Standing desk',24000]],
ups:['Power backup',none,['APC 1600VA',11800],['1500W UPS allowance',29000]],
light:['Lighting',none,['LED key light',1000],['Dual lights',4000],['Studio + ambient',8300]]}
db.keys=['Keyboard',['EvoFox Ronin · owned',0],['Compact wireless',3500],['Mechanical TKL',5600],['Hall effect 75%',9900]]
db.mouse=['Mouse',['URX Core M1 · owned',0],['Wired gaming',1600],['Wireless gaming',4200],['Ultralight wireless',8500]]
// Append only. Stored builds use stable per-category offsets.
function extend(k,rows){db[k].push(...rows)}
extend('cpu',[
 ['Ryzen 5 5500',7900,'AM4',88,95],['Ryzen 5 5600X',11500,'AM4',88,116],['Ryzen 7 5700X',15200,'AM4',88,124],['Ryzen 7 5700X3D',21800,'AM4',142,161],['Ryzen 9 5900X',24300,'AM4',142,132],
 ['Ryzen 5 7600X',21000,'AM5',142,159],['Ryzen 7 7700',26200,'AM5',88,162],['Ryzen 7 7700X',28800,'AM5',142,167],['Ryzen 9 7900',34800,'AM5',88,168],['Ryzen 9 7900X',37000,'AM5',230,172],['Ryzen 9 7950X3D',54500,'AM5',162,208],['Ryzen 9 9900X',41500,'AM5',162,181],['Ryzen 9 9900X3D',55500,'AM5',162,222],['Ryzen 9 9950X',53500,'AM5',230,186],
 ['Core i3-12100F',6800,'LGA1700',89,94],['Core i5-12400F',9950,'LGA1700',117,120],['Core i5-13400F',14250,'LGA1700',148,131],['Core i5-13600K',24800,'LGA1700',181,162],['Core i5-14600KF',21300,'LGA1700',181,166],['Core i7-14700K',35200,'LGA1700',253,180],['Core i9-14900K',46500,'LGA1700',253,190],['Core Ultra 7 265K',33500,'LGA1851',250,177],['Core Ultra 9 285K',51500,'LGA1851',250,185]])
extend('gpu',[
 ['RTX 3050 6GB',16600,70,6,26,14,350],['RTX 3060 12GB',25500,170,12,44,26,550],['RTX 3060 Ti',28200,200,8,56,34,600],['RTX 3070',32200,220,8,63,40,650],['RTX 3080',45500,320,10,81,55,750],['RTX 3090',70500,350,24,88,61,750],
 ['RTX 4060',29900,115,8,52,30,550],['RTX 4060 Ti 8GB',36500,160,8,64,39,550],['RTX 4060 Ti 16GB',44900,165,16,66,41,550],['RTX 4070',53700,200,12,84,54,650],['RTX 4070 Super',63700,220,12,96,63,650],['RTX 4070 Ti Super',84500,285,16,110,74,700],['RTX 4080 Super',113000,320,16,127,87,750],['RTX 4090',204000,450,24,163,117,850],['RTX 5050',26900,130,8,51,30,550],['RTX 5060 Ti 8GB',47500,180,8,80,50,600],
 ['Radeon RX 6600',19400,132,8,40,23,450],['Radeon RX 7600',24800,165,8,52,29,550],['Radeon RX 7600 XT',33900,190,16,56,34,600],['Radeon RX 7700 XT',41700,245,12,74,46,700],['Radeon RX 7800 XT',51500,263,16,89,57,700],['Radeon RX 7900 GRE',57500,260,16,97,64,700],['Radeon RX 7900 XT',74500,315,20,109,74,750],['Radeon RX 7900 XTX',98600,355,24,125,85,800],['Radeon RX 9060 XT 8GB',35700,150,8,75,45,550],['Intel Arc A750',18700,225,8,43,26,600],['Intel Arc B570',23500,150,10,50,31,600],['Intel Arc B580',29400,190,12,57,36,600]])
for(const [socket,ddr,list] of [
 ['AM4',4,{'A520M':5100,'B450M Pro':6900,'B550M WiFi':10800,'X570 Gaming':17900}],
 ['LGA1700',4,{'H610M D4':6200,'B660M D4':9900,'B760M D4 WiFi':12500}],
 ['LGA1700',5,{'B760M Gaming':11200,'Z790 Pro WiFi':22600,'Z790 ROG Strix':37300}],
 ['AM5',5,{'A620M':7800,'B650 Eagle AX':14900,'B650 Tomahawk WiFi':19600,'B650E Steel Legend':23500,'X670E Pro':26400,'B850M WiFi':16500,'X870E Carbon WiFi':48500,'X870E Hero':68500}],
 ['LGA1851',5,{'B860M WiFi':14600,'B860 Tomahawk':21800,'Z890 Aorus Elite':31800}]
])for(const [n,p] of Object.entries(list))db.board.push([n,p,socket,ddr])
for(const [gen,speed,unit] of [[4,3200,385],[4,3600,455],[5,5200,970],[5,6000,1190],[5,6400,1300]])for(const gb of [16,32,64,128])db.ram.push([gb+'GB DDR'+gen+' '+speed+' · '+(gb===128?'4 × 32':'2 × '+gb/2)+'GB',gb*unit,gen,gb])
for(const [name,unit] of Object.entries({'WD Blue SN580':15600,'WD Black SN850X':19500,'Samsung 990 Pro':20600,'Crucial T500':18000,'Kingston KC3000':18500,'Crucial T700 Gen 5':23900}))for(const tb of [1,2,4])db.ssd.push([tb+'TB '+name,unit*tb])
for(const [grade,watts] of [['Bronze',[450,500,600,750]],['Gold',[650,700,900,1000,1200]],['Platinum',[850,1000,1300,1600]],['Titanium',[1000,1600]]])for(const w of watts)db.psu.push([w+'W '+grade,w*({Bronze:8,Gold:13,Platinum:19,Titanium:28})[grade],w])
extend('tower',[
 ['Lian Li O11 Dynamic EVO RGB',16900,0,10],['Lian Li O11 Dynamic EVO XL',24500,0,11],['Lian Li O11 Vision',15300,0,8],['Lian Li Lancool 216 RGB',8850,3,7],['Lian Li Lancool III RGB',13700,4,10],['Lian Li Lancool 207',7990,4,8],['Lian Li O11 Dynamic Mini',10200,0,9],['Lian Li O11 Air Mini',10300,3,10],['NZXT H6 Flow',11300,3,9],['NZXT H9 Flow',15900,4,10],['NZXT H5 Flow',8500,2,8],['Hyte Y60',19800,3,8],['Hyte Y70',23600,0,10],['Corsair 4000D Airflow',8100,2,6],['Corsair 5000D Airflow',13900,2,10],['Corsair 6500X',18500,0,10],['Fractal North',14400,2,6],['Fractal North XL',18600,3,9],['Fractal Torrent',21900,5,7],['Montech King 95 Pro',14500,6,9],['Phanteks NV7',20300,0,12],['DeepCool CH560',8300,4,9],['Antec P20C',7500,3,9]])
for(const [n,p] of Object.entries({'DeepCool AG400':1850,'DeepCool AK400':2650,'DeepCool AK620':5250,'Thermalright Peerless Assassin 120':4400,'Noctua NH-D15':10200,'Cooler Master Hyper 212':3050}))db.cool.push([n+' · Air',p,0])
for(const [name,p] of Object.entries({'Arctic Liquid Freezer III':8100,'Lian Li Galahad II Trinity':11200,'NZXT Kraken Elite':19800,'Corsair iCUE H150i Elite':15900,'Cooler Master ML Core':5850,'DeepCool LS':7200}))for(const mm of [240,360])if(mm===360||!name.includes('H150'))db.cool.push([name+' · '+mm+'mm',p+(mm===360?3100:0),mm/120])
for(const [name,p] of Object.entries({'Lian Li UNI FAN SL-INF':3499,'Lian Li UNI FAN TL LCD':4990,'Arctic P12 PWM':850,'DeepCool FC120 ARGB':1350,'Noctua NF-A12x25':2850,'Corsair iCUE LINK QX120':4190}))for(let i=1;i<=10;i++)if(i!==5||p!==3499)db.fan.push([i+' × '+name,i*p,i])
for(const [inch,r,type,hz,p] of [
 [24,0,'IPS',144,11500],[24,0,'IPS',180,12900],[25,0,'IPS',240,18500],[25,0,'Fast IPS',360,32600],[27,0,'IPS',165,13900],
 [27,1,'IPS',144,14700],[27,1,'IPS',240,26700],[27,1,'Mini LED',180,33600],[27,1,'OLED',240,51900],[27,1,'QD-OLED',360,64500],[27,1,'OLED',480,85400],[32,1,'VA curved',165,21400],[32,1,'IPS',240,38500],
 [27,2,'IPS',60,22100],[27,2,'IPS',160,42400],[27,2,'Mini LED',160,60500],[32,2,'VA',60,26400],[32,2,'IPS',165,48900],[32,2,'Mini LED',240,84900],[32,2,'QD-OLED',165,76000],[42,2,'OLED',120,88900],[48,2,'OLED',144,98500]
])db.screen.push([inch+'″ '+['FHD','QHD','4K'][r]+' '+type+' · '+hz+' Hz',p,r,hz])
extend('screen',[['Samsung Odyssey OLED G6 27″',63400,1,360],['Samsung Odyssey Neo G7 32″',71200,2,165],['Samsung Odyssey Neo G8 32″',83200,2,240],['LG UltraGear 32GS95UE OLED',105000,2,240],['Alienware AW3225QF OLED',99900,2,240],['ASUS ROG PG32UCDM OLED',121000,2,240]])
extend('second',db.screen.slice(1).map(a=>a.slice(0,2)))
function products(k,title,items){
 if(!db[k])db[k]=[title,['Skip / already owned',0]]
 for(const entry of items.split('|')){
 const i=entry.lastIndexOf(' ')
 db[k].push([entry.slice(0,i),Number(entry.slice(i+1))])
 }}
products('camera','','Logitech C270 1750|Logitech C310 2400|Logitech C922 9290|Logitech Brio 100 3490|Logitech Brio 300 5690|Logitech Brio 500 11900|Logitech Brio 4K 16900|Elgato Facecam MK.2 13900|Insta360 Link 2 20500|Razer Kiyo 6600|Razer Kiyo Pro 13100|Anker PowerConf C200 5900|Phone as webcam 0')
products('audio','','Wired IEMs 1200|HyperX Cloud Stinger 2 3500|HyperX Cloud III 7700|Logitech G435 6200|Logitech G Pro X 10900|SteelSeries Arctis Nova 7 16500|Razer BlackShark V2 X 3700|Razer Barracuda X 8500|Sony WH-1000XM5 25900|Beyerdynamic DT 770 Pro 13900|Sennheiser HD 560S 15200|Audio-Technica ATH-M50x 11500')
products('desk','','100 × 60 cm compact 3200|120 × 60 cm matte black 4500|140 × 70 cm oak 7800|160 × 75 cm walnut 10500|180 × 80 cm solid wood 16200|L-shaped corner desk 13900|Glass top desk 9200|White steel frame desk 5600|Wall-mounted floating desk 6500|Manual sit-stand 14900|Dual motor sit-stand 29900|Bamboo sit-stand 35400')
products('ups','','600VA backup 3390|1000VA line interactive 6200|1200VA line interactive 8500|1500VA sine wave 17200|2 kVA online UPS 26700|3 kVA online UPS 42700|Inverter + battery allowance 22500|Surge strip only 1250')
products('light','','Warm desk lamp 1450|RGB strip 2m 890|RGBIC strip 5m 2190|Monitor light bar 3200|Smart bulb pair 2100|RGB light bars 3800|Hex panels 6 pack 5500|Triangle panels 9 pack 8900|Neon rope 3m 2900|Floor lamp 3300|Ring light 18 inch 3100|Softbox pair 4600|Elgato Key Light Air 12900|Hue Play pair 15700')
products('keys','','EvoFox Ronin TKL 3400|Redragon K552 2650|Royal Kludge RK61 4200|Royal Kludge RK84 5750|Aula F75 6200|Aula F99 7600|Keychron K2 7900|Keychron K8 Pro 10400|Keychron Q1 Max 19800|Logitech G213 3900|Logitech G Pro X TKL 16400|Logitech G915 TKL 18200|Razer Huntsman Mini 8500|Razer BlackWidow V4 15900|Wooting 60HE+ 19500|Wooting 80HE 24200|SteelSeries Apex Pro TKL 20500|Custom hot-swap barebones 7500')
products('mouse','','Logitech G102 1390|Logitech G304 2690|Logitech G502 Hero 3700|Logitech G502 X Plus 12800|Logitech G Pro X Superlight 2 12900|Razer DeathAdder Essential 1290|Razer DeathAdder V3 Pro 12500|Razer Viper V3 Pro 14200|Razer Basilisk V3 4190|Razer Orochi V2 4200|VXE R1 Pro 4400|Pulsar X2V2 8400|Glorious Model O 5100|Zowie EC2-C 6400|SteelSeries Rival 3 2650|URX Core M1 2250')
products('mic','Microphone','Lavalier mic 790|Fifine K669B 3050|Fifine AM8 5390|HyperX SoloCast 4600|HyperX QuadCast 10900|Blue Yeti 10700|Elgato Wave:3 14300|Rode NT-USB Mini 9900|Rode PodMic USB 20900|Shure MV7+ 28400|Shure SM7B + interface 49900')
products('capture','Capture card','USB HDMI dongle 950|1080p60 USB capture 2800|AVerMedia Live Gamer Mini 9400|Elgato HD60 X 16900|Elgato 4K X 26900|Elgato 4K Pro PCIe 29900|AVerMedia Live Gamer Ultra 2.1 24800')
products('streamdeck','Stream controls','USB macro pad 1500|Programmable 12-key pad 2900|Stream Deck Mini 7800|Stream Deck Neo 9900|Stream Deck MK.2 15400|Stream Deck + 20500|Stream Deck XL 24700|MIDI control surface 8400')
products('speakers','Speakers','USB stereo pair 850|Creative Pebble 2100|Creative Pebble V3 3800|Logitech Z313 4100|Logitech Z623 12500|Edifier R1280DB 12400|Edifier MR4 11600|Razer Leviathan V2 X 10400|Studio monitors pair 22000|Dolby Atmos soundbar 32500')
products('mount','Monitor mount','Single fixed arm 1450|Single gas spring 3200|Dual horizontal arm 4900|Dual stacked arm 6500|Heavy duty arm 8500|Triple monitor arm 9500|Wall bracket 1650|Laptop tray + arm 4300')
products('third','Third display','Portable 15.6″ FHD 9300|22″ IPS portrait 8200|24″ FHD IPS 10500|27″ QHD IPS 16500|32″ 4K IPS 33900|34″ ultrawide 34900|49″ super ultrawide 89900')
products('controller','Controller','Zebronics Max Link+ 1499|EvoFox Elite X 1899|Cosmic Byte Stellaris 2999|GameSir G7 SE 4700|8BitDo Ultimate 2C 3300|Xbox Wireless 5490|DualSense 6200|DualSense Edge 18900|Xbox Elite Series 2 15900|Arcade stick 9600')
products('racing','Racing gear','Wheel stand 6900|Logitech G29 + pedals 26500|Logitech G923 + pedals 32900|Thrustmaster T300 RS GT 42000|Moza R3 bundle 39500|Moza R5 bundle 54900|Direct drive cockpit bundle 129000')
products('drive','Extra storage','1TB SATA SSD 8990|2TB SATA SSD 15900|2TB HDD 5900|4TB HDD 8900|8TB HDD 15900|1TB external SSD 11900|2TB external SSD 20900|4TB external SSD 39900|Dual bay NAS + drives 38900')
products('cables','Cable management','Velcro ties 180|Braided sleeves 490|Under-desk tray 950|Raceway kit 710|Magnetic clips 450|Cable spine 1100|Tray + sleeve kit 1590|Custom sleeved PSU extensions 2850|Lian Li Strimer extensions 8500')
products('hub','USB hub / dock','4-port USB hub 750|Powered USB hub 1650|USB-C 7-in-1 2500|SD card reader hub 1300|KVM switch 3900|USB-C PD dock 5500|Thunderbolt dock 16900')
products('decor','Desk accessories','Headset stand 650|Controller dock 1450|Pegboard 1950|Oak monitor shelf 2700|Walnut monitor shelf 3400|Floating shelves 2250|Acoustic felt panels 3800|Wood slat wall 9500|Plant set 650|Display shelf 2850')
products('chair','Chair','Mesh task chair 4900|High back ergonomic 9300|Reclining gaming chair 12400|Fabric gaming chair 15900|Lumbar support mesh 19300|Premium ergonomic 31000')
products('mat','Desk mat','Black XL 650|Felt charcoal 900|Cork 1150|Leatherette 1400|RGB extended 1790|Control cloth 2100|Speed cloth 2490|Glass mouse pad 7400')
products('switches','Keyboard switches','Linear red set 1290|Tactile brown set 1450|Clicky blue set 1250|Silent linear set 2100|Gateron Milky Yellow set 2350|Kailh Box White set 2900|Cherry MX Black set 3700')
products('caps','Keycaps','Black PBT 1190|White PBT 1390|Pudding shine-through 1650|Smoky translucent 1990|Retro beige 2400|Side printed gradient 2600|Artisan accents 1450')

const keys=Object.keys(db),presets=[
['₹5L · Dream desk',500000,[7,7,3,4,2,4,3,2,5,5,3,1,3,3,1,2]],
['₹3.5L · Gaming desk',350000,[5,6,3,3,1,3,2,1,2,5,0,1,1,1,1,1]],
['₹3L · 4K creator',300000,[4,3,2,3,1,2,0,0,2,5,0,1,1,1,1,1]],
['₹1.25L · Starter',125000,[0,0,0,0,0,0,0,0,0,1,0,1,1,1,0,1]]]
const games=[['Forza Horizon 6',1,1],['GTA V Enhanced',1.22,1.07],['Cyberpunk 2077',.71,1],['Palworld',1.03,.81],['Split Fiction',1.36,1.14],['Red Dead Redemption 2',1.24,1],['Valorant',4.8,2.4],['Counter-Strike 2',3.3,1.84],['Phasmophobia',2.08,1.28],['Black Myth: Wukong',.63,.98],['Fortnite',1.52,1.22],['Apex Legends',2.05,1.4]]
const colors=['#73e5ff','#b199ff','#ff81b1','#ffb061','#bef568','#f7f9ff'],hues=[0,70,140,200,258,0]
function make(i){return {id:i,budget:presets[i][1],a:Object.fromEntries(keys.map((k,j)=>[k,presets[i][2][j]??0])),price:{},rgb:0,fx:0,res:i===3?1:2,quality:2,scale:0,rt:1,stream:0,game:0}}
function read(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
let s=read('rig4',make(0)),saved=read('saved4',[]),tab=0,opened=false,timer
for(const t of [s,...saved.map(x=>x.t)]){for(const k of keys)t.a[k]??=0}
function part(k,t=s){return db[k][1+t.a[k]]}
function cost(k,t=s){return t.price[k]??part(k,t)[1]}
function total(t=s){return keys.reduce((a,k)=>a+cost(k,t),0)}
function facts(t=s){
let p=k=>part(k,t),cpu=p('cpu'),gpu=p('gpu'),tower=p('tower'),cool=p('cool'),fans=tower[2]+cool[2]+p('fan')[2],power=cpu[3]+gpu[2]+65+fans*3,need=Math.max(gpu[6],Math.ceil(power*1.18/50)*50),issues=[],tips=[]
if(cpu[2]!==p('board')[2])issues.push('Choose a '+cpu[2]+' motherboard for this processor.')
if(p('ram')[2]!==p('board')[3])issues.push('The board needs DDR'+p('board')[3]+' RAM.')
if(p('psu')[2]<need)issues.push('Allow at least '+need+' W of PSU capacity for this build.')
if(fans>tower[3])issues.push('Reduce fans to '+tower[3]+' or fewer for this case configuration.')
if(fans<3)tips.push('Consider extra intake and exhaust fans.')
if(t.a.tower===3&&!cool[2])tips.push('Check air cooler height against the glass panel.')
if(!cool[2]&&cpu[3]>160)tips.push('Check the tower cooler’s heat capacity for this CPU.')
if(t.res>p('screen')[2])tips.push('Render resolution exceeds the screen’s native resolution.')
if(t.res===2&&gpu[3]<=8)tips.push('8GB video memory can limit textures at 4K.')
if(t.a.ups===1&&power+100>900)tips.push('Verify UPS output for the PC and screens.')
return {fans,power,need,issues,tips}}
function fps(i,t=s,opts=t){
const g=games[i],v=part('gpu',t),r=opts.res
let base=[v[4]*1.33,v[4],v[5]][r],cap=part('cpu',t)[4]*g[2]
let graphics=base*g[1]*[1.6,1.28,1,.78][opts.quality]*[1,1.28,1.51][opts.scale]
if(![6,7,8,11].includes(i))graphics*=opts.rt?(i===2?.71:1):(i===2?1.52:1.18)
if(v[3]<=8&&r===2&&opts.quality>=2&&i!==6)graphics*=.8
return Math.round(Math.min(cap,graphics)*(opts.stream?.93:1)*(part('ram',t)[3]<32&&i!==6?.96:1))}
function flash(m){clearTimeout(timer);$('note').textContent=m;$('note').hidden=false;timer=setTimeout(()=>$('note').hidden=true,2800)}
function choose(i){if(i==='custom')return;s=make(+i);tab=0;render()}
function reset(){choose(s.id);flash('Preset restored')}
function zoom(){$('scene').classList.toggle('zoomed');$('caption').textContent=$('scene').classList.contains('zoomed')?'Case detail':'Concept preview'}
function field(k,name,options){return '<label>'+name+'<select onchange="setOpt(\''+k+'\',this.value)">'+options.map((a,i)=>'<option value="'+i+'" '+(s[k]===i?'selected':'')+'>'+a+'</option>').join('')+'</select></label>'}
function setOpt(k,v){s[k]=+v;render()}
function paint(){
$('lights').innerHTML=icon('light')+'<b>RGB sync</b><div class=group>'+colors.map((c,i)=>'<button aria-label="'+['Ice blue','Violet','Rose','Amber','Lime','White'][i]+'" class="sw '+(s.rgb===i&&!s.fx?'on':'')+'" style="background:'+c+'" onclick="s.fx=0;setOpt(\'rgb\','+i+')"></button>').join('')+'</div><select aria-label="RGB effect" class=right onchange="setOpt(\'fx\',this.value)">'+['Static','Cycle','Dim','Breathe','Pulse','Off'].map((a,i)=>'<option value='+i+' '+(s.fx===i?'selected':'')+'>'+a+'</option>').join('')+'</select>'
$('lights').insertAdjacentHTML('beforeend','<input type=range min=0 max=359 aria-label="Custom RGB hue" title="Custom RGB hue" id=hueRig value="'+(s.hue??195)+'">')
$('hueRig').oninput=e=>{let h=+e.target.value;$('tint').classList.remove('spin');$('tint').style.filter='hue-rotate('+(h-195)+'deg) saturate(1.6)';$('rotors').style.fill='hsl('+h+' 95% 70%)'}
$('hueRig').onchange=e=>{s.hue=+e.target.value;s.fx=0;setOpt('rgb',6)}
$('tint').dataset.effect=s.fx
$('tint').classList.toggle('spin',s.fx===1);$('tint').style.filter=s.fx===2?'brightness(.48) saturate(.35)':s.fx===5?'brightness(.15) grayscale(1)':s.rgb===6?'hue-rotate('+((s.hue??195)-195)+'deg) saturate(1.6)':s.rgb===5?'grayscale(1)':'hue-rotate('+hues[s.rgb]+'deg)'}
function render(){
write('rig4',s)
let f=facts(),delta=s.budget-total(),custom=keys.some(k=>s.a[k]!==make(s.id).a[k])||Object.keys(s.price).length
$('preset').innerHTML=(custom?'<option value=custom>Custom build</option>':'')+presets.map(([n],i)=>'<option value='+i+' '+(!custom&&s.id===i?'selected':'')+'>'+n+'</option>').join('')
paint()
$('price').innerHTML='<div class=row><div><small>Estimated total</small><div class=cost>'+money(total())+'</div></div><button onclick="budgetBox()">'+icon('edit')+'Budget</button></div><div class=meter><div style="width:'+Math.min(100,total()/s.budget*100)+'%;'+(delta<0?'background:#ffae68':'')+'"></div></div><div class=row><small class="'+(delta<0?'warn':'accent')+'">'+money(Math.abs(delta))+(delta<0?' over budget':' left')+'</small><small>of '+money(s.budget)+'</small></div>'
let all=f.issues.concat(f.tips)
$('checks').innerHTML='<div class=row><button class="bare '+(all.length?'warn':'accent')+'" onclick="checks()">'+icon(all.length?'edit':'check')+(all.length?all.length+' checks to review':'Basic checks passed')+'</button><small>'+f.power+' W · '+f.fans+' fans</small></div>'+(all.length?'<p class=warn>'+all.join(' ')+'</p>':'')+'<div class="group sub"><button style="flex:1" onclick="exportList()">Export parts</button><button style="flex:1" onclick="randomize()">Shuffle build</button></div>'
drawPerf(f)}
function checks(){modal('Compatibility','<p>'+facts().fans+' case and radiator fans · '+facts().power+' W estimated peak · '+facts().need+' W suggested PSU minimum</p><p>Checks cover CPU socket, memory generation, a power allowance and total fan slots. The O11 assumes glass-top mode.</p><p>Confirm specific GPU clearance, BIOS, cooler mounts, cables, RGB headers and fan controllers with your builder before ordering.</p>')}
function drawPerf(f){
let list=[s.game,...games.map((g,i)=>i).filter(i=>i!==s.game)]
$('perf').innerHTML='<div class=row><h2 class=group><span class=accent>'+icon('chart')+'</span>Performance</h2><button class=bare onclick="method()">How it works</button></div><div class=fields>'+field('res','Resolution',['1080p','1440p','4K UHD'])+field('quality','Graphics',['Low','Medium','High','Ultra'])+field('scale','Upscaling',['Native','Quality','Balanced'])+'</div><div class="group tools"><label class=mut><input type=checkbox '+(s.rt?'checked':'')+' onchange="setOpt(\'rt\',+this.checked)"> Ray tracing</label><label class=mut><input type=checkbox '+(s.stream?'checked':'')+' onchange="setOpt(\'stream\',+this.checked)"> Streaming</label><select class=right aria-label="Focus game" onchange="setOpt(\'game\',this.value)">'+games.map(([n],i)=>'<option value='+i+' '+(s.game===i?'selected':'')+'>'+n+'</option>').join('')+'</select></div><div class="row sub"><small>Estimated average FPS</small><small>'+part('screen')[3]+' Hz display</small></div>'+(f.issues.length?'<p class=warn>Fix the component checks to see performance.</p>':'<div>'+list.slice(0,opened?12:5).map(i=>{let n=fps(i);return '<div class=game><span>'+games[i][0]+'</span><div class=meter><div style="width:'+Math.min(100,n/part('screen')[3]*100)+'%"></div></div><strong>~'+n+' <em>FPS</em></strong></div>'}).join('')+'</div><button style="width:100%;margin:10px 0" onclick="opened=!opened;drawPerf(facts())">'+(opened?'Show fewer':'Show all 12 games')+'</button>')+'<small>Model estimates only. Bars fill at the monitor refresh rate. Actual results vary by scene and driver.</small>'}
function performanceView(){$('perf').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}
function method(){modal('About these estimates','<p>Riglab models FPS. It does not run games or test your device. Use results to compare scenarios, not as guaranteed frame rates.</p><p>GPU starting points use published or approximated Forza Horizon 6 High + RT results at 1440p and 4K from <a href="https://www.techspot.com/article/3128-forza-horizon-6-benchmark/" target="_blank" rel="noopener">TechSpot</a>. For example, the RTX 5080 starts at 138 and 96 FPS respectively.</p><p>Other games and 1080p are rough projections. The model scales the GPU baseline for game load, preset, memory pressure and upscaling, then caps at a game-specific CPU estimate. Streaming assumes a 7% cost. Frame generation is excluded. Ray tracing is ignored for competitive games and Phasmophobia. Controls simulate scenarios even when a title lacks that exact option.</p><p>Screen size, lighting, case and SSD do not boost modeled FPS. Prices are editable estimates, including approximate allocations from prebuilt bundles. Delivery and extra controllers are excluded.</p>')}
const box=$('box')
function modal(title,html){box.innerHTML='<div class=row><h2>'+title+'</h2><button class=bare aria-label="Close" onclick="box.close()">'+icon('close')+'</button></div>'+html;if(!box.open)box.showModal();box.scrollTop=0}
box.addEventListener('click',e=>{if(e.target===box&&e.clientX<box.getBoundingClientRect().left)box.close()})
function detail(k,a){switch(k){case'cpu':return a[2]+' · '+a[3]+' W allowance';case'gpu':return a[3]+' GB VRAM · '+a[2]+' W';case'board':return a[2]+' · DDR'+a[3];case'tower':return a[2]+' included · '+a[3]+' fan positions';case'cool':return a[2]+' radiator fans';case'screen':return ['1080p','1440p','4K'][a[2]]+' · '+a[3]+' Hz';default:return ''}}
function swap(k,i){s.a[k]=i;delete s.price[k];if(k==='screen')s.res=part(k)[2];finish()}
function finish(){box.close();render()}
function budgetBox(){modal('Set your budget','<form onsubmit="event.preventDefault();s.budget=+$(\'budget\').value;finish()"><label>Budget in ₹<input type=number id=budget min=1000 max=99999999 required value='+s.budget+'></label><button class=primary>Apply budget</button></form>')}
function saveBox(){modal('Save build','<form onsubmit="event.preventDefault();saveBuild()"><label>Build name<input id=name maxlength=52 required value="My build '+(saved.length+1)+'"></label><p>'+part('cpu')[0]+' · '+part('gpu')[0]+' · '+money(total())+'</p><button class=primary>Save on this device</button></form>')}
function saveBuild(){let name=$('name').value.trim();if(!name)return;$('name').value=name;saved.unshift({name,t:structuredClone(s)});let ok=write('saved4',saved);box.close();flash(ok?'Build saved':'Saved for this session only')}
const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function library(){modal('Saved builds',saved.map(({name,t},i)=>'<div class=card><h3>'+esc(name)+'</h3><p>'+part('gpu',t)[0]+' · '+money(total(t))+'</p><div class=group><button onclick="s=structuredClone(saved['+i+'].t);finish()">Load</button><button onclick="compareBox('+(4+i)+')">Compare</button><button class="right bare" onclick="removeBuild('+i+')">Delete</button></div></div>').join('')||'<p>Save your first configuration to compare prices and performance later.</p><button onclick="saveBox()">Save current build</button>')}
function removeBuild(i){modal('Delete saved build?','<p>'+esc(saved[i].name)+'</p><div class=group><button onclick="library()">Cancel</button><button onclick="saved.splice('+i+',1);write(\'saved4\',saved);library()">Delete</button></div>')}
function compareBox(idx=s.id===0?1:0){
let choices=[...presets.map(([name],i)=>({name,t:make(i)})),...saved],t=choices[idx].t
let pair=(n,a,b)=>'<div class=comp><small>'+n+'</small><span>'+a+'</span><span>'+b+'</span></div>'
modal('Compare builds','<p>Current build on the left. Both use your current game settings.</p><select style="width:100%" onchange="compareBox(+this.value)">'+choices.map(({name},i)=>'<option value='+i+' '+(idx===i?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select>'+pair('Estimated price',money(total()),money(total(t)))+pair('Power estimate',facts().power+' W',facts(t).power+' W')+games.map((g,i)=>pair(g[0],...[s,t].map(b=>facts(b).issues.length?'Check parts':'~'+fps(i,b,s)+' FPS'))).join('')+keys.map(k=>pair(db[k][0],part(k)[0],part(k,t)[0])).join(''))}
function exportList(){
let data=[['Category','Selection','INR'],...keys.map(k=>[db[k][0],part(k)[0],cost(k)]),['Total','',total()],['Budget','',s.budget],['Checks',facts().issues.concat(facts().tips).join(' ')],['Game settings',['1080p','1440p','4K'][s.res],['Low','Medium','High','Ultra'][s.quality]],['Upscaling',['Native','Quality','Balanced'][s.scale]],['RT',s.rt,'Streaming',s.stream],...games.map(([n],i)=>[n,'Estimated FPS',facts().issues.length?'Unavailable':fps(i)])]
let a=document.createElement('a');a.download='Riglab-build.csv';a.href=URL.createObjectURL(new Blob(['\uFEFF'+data.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function randomize(){
let best=null,score=-1
for(let i=0;i<600;i++){
let t=structuredClone(s);for(let k of keys.slice(0,9)){t.a[k]=Math.floor(Math.random()*(db[k].length-1));delete t.price[k]}
function matching(k,accept){let list=db[k].slice(1).map((a,i)=>accept(a)?i:-1).filter(i=>i>=0);if(list.length)t.a[k]=list[Math.floor(Math.random()*list.length)]}
matching('board',a=>a[2]===part('cpu',t)[2])
matching('ram',a=>a[2]===part('board',t)[3])
matching('fan',a=>a[2]<=part('tower',t)[3]-part('cool',t)[2]-part('tower',t)[2])
matching('psu',a=>a[2]>=facts(t).need)
let f=facts(t),p=total(t)
if(f.issues.length||f.tips.length>facts().tips.length||p>s.budget||f.fans<3)continue
let rank=fps(s.game,t)*(.7+Math.random()*.3)
if(rank>score){score=rank;best=t}}
if(best){s=best;render();flash('New PC parts · desk setup kept')}else flash('No match found. Raise budget or adjust desk setup.')}
render()