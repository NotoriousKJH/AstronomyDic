import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outputPath = join(root, 'src', 'data', 'additionalTerms2.json');

const anchors = {
  '태양계와 천체': ['planet', 'orbital-resonance', 'stellar-wind'],
  '별과 항성진화': ['main-sequence', 'nuclear-fusion', 'supernova'],
  '은하와 성간물질': ['galaxy', 'interstellar-medium', 'star-formation-rate'],
  우주론: ['lambda-cdm', 'cosmic-microwave-background', 'hubble-law'],
  관측천문학: ['spectroscopy', 'photometry', 'sky-survey'],
  '천체물리 기본 개념': ['gravity', 'plasma', 'blackbody-radiation'],
};

const categoryNotes = {
  '태양계와 천체': '궤도, 표면, 태양 활동을 더 세밀하게 구분할 때 필요하다',
  '별과 항성진화': '별의 내부 구조와 진화 경로를 더 정밀하게 설명할 때 쓰인다',
  '은하와 성간물질': '은하의 형태, 가스 순환, 별 형성 역사를 읽는 데 중요하다',
  우주론: '우주 팽창과 초기 우주의 관측량을 모형과 연결한다',
  관측천문학: '망원경과 검출기가 만든 자료를 신뢰할 수 있는 물리량으로 바꾼다',
  '천체물리 기본 개념': '여러 천체 현상 뒤에 공통으로 깔린 물리 과정을 표현한다',
};

const rows = `
synodic-period|회합주기|Synodic Period|태양계와 천체|지구에서 보아 천체가 같은 배치로 다시 돌아오는 데 걸리는 시간
sidereal-period|항성주기|Sidereal Period|태양계와 천체|배경별을 기준으로 천체가 한 바퀴 공전하거나 자전하는 데 걸리는 시간
opposition|충|Opposition|태양계와 천체|외행성이 하늘에서 태양과 반대 방향에 놓이는 배치
conjunction|합|Conjunction|태양계와 천체|두 천체가 하늘에서 거의 같은 방향에 놓이는 배치
elongation|이각|Elongation|태양계와 천체|태양과 행성이 하늘에서 벌어진 각거리
perihelion|근일점|Perihelion|태양계와 천체|태양 주위를 도는 천체가 태양에 가장 가까워지는 궤도 위치
aphelion|원일점|Aphelion|태양계와 천체|태양 주위를 도는 천체가 태양에서 가장 멀어지는 궤도 위치
periapsis|근점|Periapsis|태양계와 천체|궤도 운동에서 중심 천체에 가장 가까운 지점
apoapsis|원점|Apoapsis|태양계와 천체|궤도 운동에서 중심 천체에서 가장 먼 지점
eccentricity|이심률|Eccentricity|태양계와 천체|궤도가 원에서 얼마나 벗어났는지를 나타내는 값
inclination|궤도경사|Inclination|태양계와 천체|기준면에 대해 궤도면이 기울어진 각도
obliquity|자전축 경사|Obliquity|태양계와 천체|천체의 자전축이 공전 궤도면에 대해 기울어진 정도
precession|세차운동|Precession|태양계와 천체|자전축이나 궤도 방향이 긴 시간에 걸쳐 원뿔 모양으로 도는 운동
nutation|장동|Nutation|태양계와 천체|세차운동 위에 겹쳐지는 작은 주기적 흔들림
libration|칭동|Libration|태양계와 천체|달처럼 조석 고정된 천체에서 조금 더 넓은 표면이 보이게 하는 흔들림
regolith|레골리스|Regolith|태양계와 천체|암석 천체 표면을 덮은 부서진 먼지와 파편층
mare|달의 바다|Lunar Mare|태양계와 천체|달 표면의 어둡고 평탄한 현무암질 평원
highlands|달의 고지|Lunar Highlands|태양계와 천체|달에서 밝게 보이는 오래되고 충돌구가 많은 고지대
planetary-differentiation|행성분화|Planetary Differentiation|태양계와 천체|밀도 차이로 금속 핵, 맨틀, 지각 같은 층이 나뉘는 과정
core-mantle-crust|핵-맨틀-지각|Core-Mantle-Crust|태양계와 천체|분화된 암석 행성에서 볼 수 있는 대표적인 내부 층 구조
magnetosphere|자기권|Magnetosphere|태양계와 천체|행성 자기장이 태양풍을 밀어내며 만드는 보호 영역
bow-shock|활꼴충격파|Bow Shock|태양계와 천체|태양풍이나 플라스마 흐름이 자기권 앞에서 급격히 느려지는 충격파
magnetotail|자기꼬리|Magnetotail|태양계와 천체|태양풍에 의해 행성 자기권이 태양 반대쪽으로 길게 늘어난 부분
aurora|오로라|Aurora|태양계와 천체|자기권 입자가 대기와 충돌해 극지방 하늘에 빛을 내는 현상
solar-cycle|태양활동주기|Solar Cycle|태양계와 천체|흑점 수와 태양 자기 활동이 약 11년 주기로 변하는 현상
sunspot|흑점|Sunspot|태양계와 천체|태양 표면에서 자기장이 강해 주변보다 어둡게 보이는 영역
coronal-mass-ejection|코로나질량방출|Coronal Mass Ejection|태양계와 천체|태양 코로나에서 거대한 플라스마와 자기장이 우주 공간으로 방출되는 사건
solar-flare|태양 플레어|Solar Flare|태양계와 천체|태양 대기에서 자기 에너지가 갑자기 방출되는 폭발적 밝기 증가
heliosphere|태양권|Heliosphere|태양계와 천체|태양풍이 성간물질 속에 만들어 놓은 거대한 영역
heliopause|태양권계면|Heliopause|태양계와 천체|태양풍 압력과 성간물질 압력이 균형을 이루는 태양권의 바깥 경계
parker-spiral|파커 나선|Parker Spiral|태양계와 천체|태양 자전 때문에 태양풍 속 자기장이 나선형으로 감기는 구조
solar-constant|태양상수|Solar Constant|태양계와 천체|지구 궤도 거리에서 단위 면적이 받는 태양 복사 에너지
asteroid-belt|소행성대|Asteroid Belt|태양계와 천체|화성과 목성 사이에 소행성이 많이 모여 있는 영역
zodiac|황도대|Zodiac|태양계와 천체|태양, 달, 행성이 주로 지나가는 하늘의 띠 모양 영역
bok-globule|복구상체|Bok Globule|별과 항성진화|별 탄생 전 단계의 작고 어두운 조밀한 분자구름
herbig-haro-object|허빅-아로 천체|Herbig-Haro Object|별과 항성진화|젊은 별의 제트가 주변 가스와 충돌해 빛나는 작은 성운 구조
bipolar-outflow|쌍극분출|Bipolar Outflow|별과 항성진화|원시별 양쪽 방향으로 물질이 빠르게 빠져나가는 흐름
stellar-jet|항성 제트|Stellar Jet|별과 항성진화|젊은 별이나 강착 천체에서 좁은 방향으로 분출되는 고속 물질 흐름
accretion-rate|강착률|Accretion Rate|별과 항성진화|중심 천체로 단위 시간에 유입되는 물질의 양
deuterium-burning|중수소 연소|Deuterium Burning|별과 항성진화|갈색왜성이나 원시별에서 중수소가 핵융합되는 과정
lithium-burning|리튬 연소|Lithium Burning|별과 항성진화|별 내부 온도가 충분히 높을 때 리튬이 핵반응으로 사라지는 과정
convective-zone|대류층|Convective Zone|별과 항성진화|뜨거운 물질이 오르내리며 에너지를 운반하는 별 내부 영역
radiative-zone|복사층|Radiative Zone|별과 항성진화|광자가 흡수와 재방출을 반복하며 에너지를 운반하는 별 내부 영역
photosphere|광구|Photosphere|별과 항성진화|별에서 가시광선이 주로 빠져나오는 겉보기 표면
chromosphere|채층|Chromosphere|별과 항성진화|광구 위에 있는 비교적 얇고 붉은 빛을 내는 태양 대기층
corona|코로나|Corona|별과 항성진화|태양과 별의 바깥쪽에 있는 매우 뜨거운 희박한 대기
granulation|쌀알무늬|Granulation|별과 항성진화|태양 광구에서 대류 세포가 쌀알처럼 보이는 패턴
differential-rotation|차등자전|Differential Rotation|별과 항성진화|별이나 행성의 위도마다 자전 속도가 다른 현상
stellar-activity|항성활동|Stellar Activity|별과 항성진화|흑점, 플레어, 자기장 변화처럼 별 표면과 대기에서 나타나는 활동
flaring-star|플레어 별|Flaring Star|별과 항성진화|자기 활동으로 갑작스러운 밝기 증가를 자주 보이는 별
flare-star|섬광성|Flare Star|별과 항성진화|짧고 강한 플레어를 반복적으로 일으키는 낮은 질량의 별
variable-star|변광성|Variable Star|별과 항성진화|밝기가 시간에 따라 변하는 별
mira-variable|미라형 변광성|Mira Variable|별과 항성진화|긴 주기와 큰 밝기 변화를 보이는 늙은 적색거성 변광성
delta-scuti-variable|방패자리 델타형 변광성|Delta Scuti Variable|별과 항성진화|짧은 주기로 맥동하는 중간질량 별
beta-cephei-variable|세페우스자리 베타형 변광성|Beta Cephei Variable|별과 항성진화|무거운 푸른 별에서 나타나는 짧은 주기의 맥동 변광성
luminous-blue-variable|고광도 청색변광성|Luminous Blue Variable|별과 항성진화|매우 무겁고 불안정해 큰 질량 손실과 밝기 변화를 보이는 별
red-supergiant|적색초거성|Red Supergiant|별과 항성진화|무거운 별이 말기에 팽창해 차갑고 거대한 외피를 가진 단계
yellow-supergiant|황색초거성|Yellow Supergiant|별과 항성진화|초거성 진화 과정에서 중간 표면온도를 가진 밝은 별
carbon-star|탄소별|Carbon Star|별과 항성진화|대기 중 탄소가 산소보다 많아 분자 흡수선이 강한 늙은 별
s-process|느린 중성자 포획 과정|S-Process|별과 항성진화|중성자를 천천히 포획해 무거운 원소를 만드는 핵합성 과정
r-process|빠른 중성자 포획 과정|R-Process|별과 항성진화|초신성이나 중성자별 병합 같은 극한 환경에서 무거운 원소를 빠르게 만드는 과정
p-process|양성자 풍부 핵합성|P-Process|별과 항성진화|중성자 부족 동위원소를 만드는 핵합성 경로
helium-flash|헬륨섬광|Helium Flash|별과 항성진화|저질량 적색거성 중심에서 헬륨 핵융합이 급격히 시작되는 사건
common-envelope|공통외피|Common Envelope|별과 항성진화|쌍성의 한 별 외피가 동반성을 감싸며 궤도가 급격히 줄어드는 단계
mass-transfer|질량전달|Mass Transfer|별과 항성진화|쌍성에서 한 별의 물질이 다른 별로 이동하는 과정
accretion-powered-pulsar|강착동력 펄서|Accretion-Powered Pulsar|별과 항성진화|동반성 물질을 받는 중성자별이 강착 에너지로 펄스를 내는 계
millisecond-pulsar|밀리초 펄서|Millisecond Pulsar|별과 항성진화|매우 빠르게 회전해 밀리초 단위 주기를 가진 펄서
pulsar-wind-nebula|펄서풍성운|Pulsar Wind Nebula|별과 항성진화|펄서에서 나온 입자 바람이 주변 물질과 상호작용해 빛나는 성운
de-vaucouleurs-profile|드보쿨뢰르 윤곽|De Vaucouleurs Profile|은하와 성간물질|타원은하 밝기 분포를 나타내는 대표적인 표면밝기 법칙
exponential-disk|지수원반|Exponential Disk|은하와 성간물질|나선은하 원반 밝기가 반지름에 따라 지수적으로 감소하는 구조
sersic-index|세르식 지수|Sersic Index|은하와 성간물질|은하 표면밝기 분포의 집중도를 나타내는 매개변수
rotation-curve|회전곡선|Rotation Curve|은하와 성간물질|은하 중심에서 거리별 공전 속도를 나타낸 곡선
baryonic-tully-fisher|바리온 털리-피셔 관계|Baryonic Tully-Fisher Relation|은하와 성간물질|은하의 바리온 질량과 회전 속도 사이의 경험적 관계
fundamental-plane|기본평면|Fundamental Plane|은하와 성간물질|타원은하의 크기, 표면밝기, 속도분산 사이의 관계
color-magnitude-diagram|색-등급도|Color-Magnitude Diagram|은하와 성간물질|별이나 은하의 색과 밝기를 함께 나타낸 도표
red-sequence|적색계열|Red Sequence|은하와 성간물질|별 형성이 약하고 붉은 은하들이 색-등급도에서 이루는 계열
blue-cloud|청색구름|Blue Cloud|은하와 성간물질|별 형성이 활발한 푸른 은하들이 색-등급도에서 모이는 영역
green-valley|녹색계곡|Green Valley|은하와 성간물질|청색구름과 적색계열 사이의 전이 은하 영역
quenching|별 형성 억제|Quenching|은하와 성간물질|은하에서 새로운 별 형성이 약해지거나 멈추는 과정
gas-accretion|가스 유입|Gas Accretion|은하와 성간물질|은하가 주변 매질에서 새로운 가스를 받아들이는 과정
cold-flow|차가운 흐름|Cold Flow|은하와 성간물질|차가운 가스가 필라멘트를 따라 은하로 유입되는 흐름
galactic-fountain|은하분수|Galactic Fountain|은하와 성간물질|초신성으로 밀려난 가스가 다시 은하 원반으로 떨어지는 순환
outflow|유출류|Outflow|은하와 성간물질|별 형성이나 활동은하핵이 가스를 은하 밖으로 밀어내는 흐름
inflow|유입류|Inflow|은하와 성간물질|은하나 중심부로 물질이 흘러 들어가는 흐름
molecular-line|분자선|Molecular Line|은하와 성간물질|분자의 회전이나 진동 전이로 생기는 스펙트럼선
carbon-monoxide-line|일산화탄소선|Carbon Monoxide Line|은하와 성간물질|분자수소를 추적하는 데 자주 쓰는 CO 분자 전파선
dust-extinction|먼지소광|Dust Extinction|은하와 성간물질|먼지가 별빛을 흡수하고 산란해 어둡게 만드는 효과
dust-reddening|먼지적색화|Dust Reddening|은하와 성간물질|먼지가 푸른빛을 더 많이 산란시켜 천체 색을 붉게 만드는 효과
polycyclic-aromatic-hydrocarbon|다환방향족탄화수소|Polycyclic Aromatic Hydrocarbon|은하와 성간물질|성간먼지와 적외선 방출에서 중요한 복잡한 탄소 분자
cosmic-ray|우주선|Cosmic Ray|은하와 성간물질|우주 공간에서 날아오는 고에너지 입자
super-bubble|초거품|Superbubble|은하와 성간물질|여러 초신성과 항성풍이 성간물질에 만든 거대한 공동
chimney|은하 굴뚝|Galactic Chimney|은하와 성간물질|초거품이 원반을 뚫고 헤일로로 가스를 연결하는 통로
h-alpha-map|H알파 지도|H-Alpha Map|은하와 성간물질|전리수소 방출선을 이용해 별 형성 영역을 표시한 지도
metallicity-gradient|금속도 기울기|Metallicity Gradient|은하와 성간물질|은하 안에서 위치에 따라 금속함량이 달라지는 경향
halo-stream|헤일로 흐름|Halo Stream|은하와 성간물질|은하 헤일로에 남은 과거 병합 천체의 별 흐름
stellar-stream|항성흐름|Stellar Stream|은하와 성간물질|조석력으로 찢긴 성단이나 왜소은하 별들이 만든 긴 구조
satellite-galaxy|위성은하|Satellite Galaxy|은하와 성간물질|더 큰 은하 주위를 도는 작은 은하
tidal-dwarf-galaxy|조석왜소은하|Tidal Dwarf Galaxy|은하와 성간물질|은하 상호작용으로 끌려 나온 물질에서 형성된 왜소은하
brightest-cluster-galaxy|최휘은하단은하|Brightest Cluster Galaxy|은하와 성간물질|은하단에서 가장 밝고 보통 중심부에 위치한 거대 은하
cooling-flow|냉각흐름|Cooling Flow|은하와 성간물질|은하단 중심의 뜨거운 가스가 냉각되어 안쪽으로 흐르는 현상
virgo-cluster|처녀자리 은하단|Virgo Cluster|은하와 성간물질|국부은하군 근처에 있는 대표적인 가까운 은하단
luminosity-distance|광도거리|Luminosity Distance|우주론|관측 밝기와 실제 광도를 연결해 정의한 우주론적 거리
angular-diameter-distance|각지름거리|Angular Diameter Distance|우주론|천체의 실제 크기와 보이는 각크기를 연결하는 거리
distance-modulus|거리모듈러스|Distance Modulus|우주론|겉보기등급과 절대등급 차이로 표현한 거리 척도
cosmic-age|우주 나이|Cosmic Age|우주론|빅뱅 이후 현재까지 흐른 시간
conformal-time|등각시간|Conformal Time|우주론|팽창하는 우주에서 빛의 경로를 단순하게 표현하기 위해 쓰는 시간 좌표
particle-horizon|입자지평선|Particle Horizon|우주론|빅뱅 이후 신호가 도달할 수 있었던 최대 거리
event-horizon-cosmology|우주 사건지평선|Cosmic Event Horizon|우주론|현재 보낸 신호가 미래에도 도달할 수 없는 영역을 가르는 경계
last-scattering-surface|최종산란면|Last Scattering Surface|우주론|우주배경복사가 마지막으로 물질과 산란한 뒤 자유롭게 온 표면
sound-horizon|음향지평선|Sound Horizon|우주론|초기 우주 플라스마에서 음향파가 이동할 수 있었던 최대 거리
recombination-redshift|재결합 적색편이|Recombination Redshift|우주론|재결합 시기의 우주 팽창 정도를 적색편이로 나타낸 값
decoupling|탈결합|Decoupling|우주론|복사와 물질이 더 이상 강하게 상호작용하지 않고 따로 진화하기 시작한 과정
neutrino-background|우주 중성미자 배경|Cosmic Neutrino Background|우주론|초기 우주에서 분리되어 지금까지 남아 있을 것으로 예측되는 중성미자 배경
effective-neutrino-number|유효 중성미자 수|Effective Neutrino Number|우주론|초기 우주의 상대론적 입자 성분을 나타내는 우주론 매개변수
baryon-density|바리온 밀도|Baryon Density|우주론|우주 안의 보통물질 평균 밀도
cold-dark-matter|차가운 암흑물질|Cold Dark Matter|우주론|초기 우주에서 느리게 움직였다고 가정되는 암흑물질 성분
warm-dark-matter|따뜻한 암흑물질|Warm Dark Matter|우주론|차가운 암흑물질보다 빠르게 움직여 작은 구조 형성을 억제할 수 있는 후보
self-interacting-dark-matter|자기상호작용 암흑물질|Self-Interacting Dark Matter|우주론|암흑물질 입자끼리 약한 비중력 상호작용을 한다는 가설
axion|액시온|Axion|우주론|강한 상호작용 문제 해결에서 나온 가벼운 암흑물질 후보 입자
wimp|윔프|WIMP|우주론|약하게 상호작용하는 무거운 입자로 제안된 암흑물질 후보
sterile-neutrino|무균 중성미자|Sterile Neutrino|우주론|표준 약한 상호작용을 하지 않는 가설적 중성미자
primordial-black-hole|원시 블랙홀|Primordial Black Hole|우주론|별의 죽음이 아니라 초기 우주의 밀도 요동으로 생겼을 수 있는 블랙홀
cosmic-string|우주끈|Cosmic String|우주론|초기 우주 상전이에서 남았을 수 있는 1차원 위상 결함
domain-wall|도메인 벽|Domain Wall|우주론|서로 다른 진공 상태 영역을 가르는 2차원 위상 결함
monopole|자기 단극자|Magnetic Monopole|우주론|북극이나 남극 하나만 가진 것으로 가정되는 입자
anthropic-principle|인류 원리|Anthropic Principle|우주론|관측 가능한 우주는 관측자가 존재할 조건과 무관하지 않다는 논의
eternal-inflation|영원한 급팽창|Eternal Inflation|우주론|급팽창이 일부 영역에서 계속 이어질 수 있다는 이론적 시나리오
slow-roll|느린 굴림|Slow Roll|우주론|급팽창 장이 퍼텐셜을 천천히 내려오며 팽창을 지속하는 조건
inflaton|인플라톤|Inflaton|우주론|급팽창을 일으킨 것으로 가정되는 스칼라장
reheating|재가열|Reheating|우주론|급팽창 뒤 인플라톤 에너지가 입자와 복사로 전환되는 과정
baryogenesis|바리온 생성|Baryogenesis|우주론|초기 우주에서 물질과 반물질 비대칭이 생긴 과정
leptogenesis|렙톤 생성|Leptogenesis|우주론|렙톤 비대칭이 생기고 바리온 비대칭으로 이어질 수 있는 과정
big-rip|빅 립|Big Rip|우주론|암흑에너지가 극단적일 때 모든 구조가 찢어지는 미래 시나리오
heat-death|열적 죽음|Heat Death|우주론|우주가 최대 엔트로피에 가까워져 사용 가능한 에너지가 사라지는 미래 시나리오
aperture|구경|Aperture|관측천문학|망원경이나 렌즈가 빛을 모으는 유효 지름
focal-length|초점거리|Focal Length|관측천문학|광학계가 빛을 초점에 모으는 거리
focal-ratio|초점비|Focal Ratio|관측천문학|초점거리를 구경으로 나눈 값으로 광학계의 밝기와 시야 특성을 나타낸다
plate-scale|판척도|Plate Scale|관측천문학|검출기 위 거리와 하늘의 각거리 사이의 변환 비율
field-of-view|시야각|Field of View|관측천문학|한 번에 관측할 수 있는 하늘 영역의 크기
dithering|디더링|Dithering|관측천문학|여러 노출 사이에 망원경 위치를 조금씩 바꾸어 결함과 잡음을 줄이는 기법
stacking|영상합성|Stacking|관측천문학|여러 관측 영상을 합쳐 신호대잡음비를 높이는 처리
deconvolution|역합성|Deconvolution|관측천문학|점확산함수의 영향을 줄여 흐려진 이미지를 복원하는 기법
aperture-photometry|구경측광|Aperture Photometry|관측천문학|정해진 원형 영역 안의 빛을 합산해 천체 밝기를 재는 방법
psf-photometry|PSF 측광|PSF Photometry|관측천문학|점확산함수 모형을 맞춰 붐비는 별밭에서 밝기를 재는 방법
spectroscopy-slit|분광 슬릿|Spectroscopy Slit|관측천문학|분광기에서 특정 하늘 영역의 빛만 통과시키는 좁은 틈
echelle-spectrograph|에셸 분광기|Echelle Spectrograph|관측천문학|넓은 파장 범위를 높은 분해능으로 나누어 기록하는 분광기
grism|그리즘|Grism|관측천문학|프리즘과 회절격자의 기능을 결합한 분광 소자
integral-field-unit|적분장 장치|Integral Field Unit|관측천문학|2차원 하늘 영역의 각 지점에서 스펙트럼을 얻는 장치
adaptive-optics-guide-star|적응광학 기준별|Adaptive Optics Guide Star|관측천문학|대기 흔들림을 측정하기 위해 기준으로 삼는 별
laser-guide-star|레이저 기준별|Laser Guide Star|관측천문학|레이저로 대기 상층을 빛나게 해 만든 인공 기준별
wavefront-sensor|파면센서|Wavefront Sensor|관측천문학|대기와 광학계가 만든 빛의 파면 왜곡을 측정하는 장치
seeing-disk|시상원반|Seeing Disk|관측천문학|대기 흔들림 때문에 점광원이 이미지에서 퍼져 보이는 원반
airmass|대기질량|Airmass|관측천문학|천체 빛이 통과하는 대기 경로 길이를 천정 방향과 비교한 값
extinction-coefficient|소광계수|Extinction Coefficient|관측천문학|대기가 빛을 약하게 만드는 정도를 나타내는 보정 계수
sky-background|하늘배경|Sky Background|관측천문학|천체가 없는 하늘 자체에서 오는 밝기 신호
light-pollution|광공해|Light Pollution|관측천문학|인공조명이 밤하늘 배경을 밝게 만들어 관측을 방해하는 현상
photometric-system|측광계|Photometric System|관측천문학|필터와 영점 정의로 이루어진 밝기 측정 체계
johnson-cousins-system|존슨-커즌스 측광계|Johnson-Cousins System|관측천문학|UBVRI 필터를 중심으로 한 전통적인 광학 측광계
sdss-filters|SDSS 필터|SDSS Filters|관측천문학|슬론 디지털 전천탐사에서 사용한 ugriz 광학 필터 체계
gaia-mission|가이아 임무|Gaia Mission|관측천문학|별 위치, 시차, 고유운동을 초정밀로 측정하는 ESA 우주망원경 임무
jwst|제임스웹 우주망원경|James Webb Space Telescope|관측천문학|적외선으로 초기 은하와 별 탄생 영역, 외계행성을 관측하는 우주망원경
hubble-space-telescope|허블 우주망원경|Hubble Space Telescope|관측천문학|가시광과 자외선 중심의 대표적인 우주망원경
chandra|찬드라 X선 관측선|Chandra X-ray Observatory|관측천문학|고에너지 우주를 높은 해상도의 X선으로 관측하는 우주망원경
alma|알마|ALMA|관측천문학|밀리미터와 서브밀리미터 전파를 관측하는 대형 간섭계
event-horizon-telescope|사건의지평선망원경|Event Horizon Telescope|관측천문학|지구 규모 전파간섭계로 블랙홀 그림자를 관측하는 배열
rubin-observatory|베라 루빈 천문대|Vera Rubin Observatory|관측천문학|넓은 하늘을 반복 관측해 시간영역 천문학을 이끌 지상 천문대
roman-space-telescope|로먼 우주망원경|Roman Space Telescope|관측천문학|넓은 적외선 시야로 암흑에너지와 외계행성 연구를 목표로 하는 우주망원경
two-body-problem|이체문제|Two-Body Problem|천체물리 기본 개념|두 물체가 중력으로 서로 운동하는 문제
three-body-problem|삼체문제|Three-Body Problem|천체물리 기본 개념|세 물체가 중력으로 상호작용해 일반 해가 복잡해지는 문제
n-body-simulation|N체 시뮬레이션|N-Body Simulation|천체물리 기본 개념|많은 입자의 중력 상호작용을 수치적으로 계산하는 방법
lagrangian-mechanics|라그랑주 역학|Lagrangian Mechanics|천체물리 기본 개념|작용 원리와 일반화 좌표로 운동을 기술하는 역학 형식
hamiltonian-mechanics|해밀턴 역학|Hamiltonian Mechanics|천체물리 기본 개념|에너지 함수와 위상공간을 이용해 운동을 기술하는 역학 형식
poisson-equation|푸아송 방정식|Poisson Equation|천체물리 기본 개념|질량 밀도와 중력 퍼텐셜 사이의 관계를 주는 방정식
virial-radius|비리얼 반지름|Virial Radius|천체물리 기본 개념|중력계가 대략 동역학적 평형에 이른 영역의 대표 반지름
free-free-emission|자유-자유 방출|Free-Free Emission|천체물리 기본 개념|전자가 이온 근처를 지나며 감속되어 내는 연속 복사
bound-free-transition|결합-자유 전이|Bound-Free Transition|천체물리 기본 개념|원자에 묶인 전자가 광자와 상호작용해 이온화되거나 재결합하는 전이
line-broadening|선폭넓어짐|Line Broadening|천체물리 기본 개념|스펙트럼선이 여러 물리 효과 때문에 넓어지는 현상
thermal-broadening|열적 선폭넓어짐|Thermal Broadening|천체물리 기본 개념|입자의 열운동 속도 분포 때문에 스펙트럼선이 넓어지는 현상
pressure-broadening|압력 선폭넓어짐|Pressure Broadening|천체물리 기본 개념|입자 충돌이 원자 에너지 준위를 교란해 스펙트럼선이 넓어지는 현상
zeeman-effect|제만 효과|Zeeman Effect|천체물리 기본 개념|자기장 속에서 스펙트럼선이 갈라지는 현상
stark-effect|슈타르크 효과|Stark Effect|천체물리 기본 개념|전기장 속에서 스펙트럼선이 갈라지거나 이동하는 현상
faraday-rotation|패러데이 회전|Faraday Rotation|천체물리 기본 개념|자기화된 플라스마를 지나는 편광면이 회전하는 현상
polarization|편광|Polarization|천체물리 기본 개념|빛의 전기장 진동 방향이 특정한 질서를 갖는 상태
scattering|산란|Scattering|천체물리 기본 개념|빛이나 입자가 물질과 상호작용해 진행 방향을 바꾸는 과정
rayleigh-scattering|레일리 산란|Rayleigh Scattering|천체물리 기본 개념|파장보다 작은 입자가 짧은 파장 빛을 더 강하게 산란하는 현상
mie-scattering|미 산란|Mie Scattering|천체물리 기본 개념|파장과 비슷한 크기의 입자에 의한 빛 산란
photoionization|광이온화|Photoionization|천체물리 기본 개념|광자가 원자나 이온에서 전자를 떼어내는 과정
collisional-ionization|충돌이온화|Collisional Ionization|천체물리 기본 개념|입자 충돌로 원자나 이온에서 전자가 떨어져 나가는 과정
cooling-function|냉각함수|Cooling Function|천체물리 기본 개념|가스가 온도와 조성에 따라 에너지를 잃는 효율을 나타내는 함수
cooling-time|냉각시간|Cooling Time|천체물리 기본 개념|뜨거운 가스가 복사로 에너지를 잃어 식는 데 걸리는 시간
plasma-beta|플라스마 베타|Plasma Beta|천체물리 기본 개념|가스압과 자기압의 비율
alfven-wave|알fvén파|Alfven Wave|천체물리 기본 개념|자기장을 따라 전파되는 자기유체역학 파동
magnetic-reconnection|자기재결합|Magnetic Reconnection|천체물리 기본 개념|자기장 선 구조가 바뀌며 자기 에너지가 열과 입자 에너지로 전환되는 과정
dynamo-effect|다이너모 효과|Dynamo Effect|천체물리 기본 개념|회전하고 대류하는 전도성 유체가 자기장을 증폭하는 과정
equation-of-state|상태방정식|Equation of State|천체물리 기본 개념|압력, 밀도, 온도 같은 물리량 사이의 관계
polytrope|폴리트로프|Polytrope|천체물리 기본 개념|압력과 밀도 사이를 거듭제곱 관계로 근사한 별 구조 모형
lane-emden-equation|레인-엠덴 방정식|Lane-Emden Equation|천체물리 기본 개념|폴리트로프 구의 밀도 구조를 구하는 미분방정식
gravitational-potential|중력 퍼텐셜|Gravitational Potential|천체물리 기본 개념|중력장에서 단위 질량이 가지는 위치 에너지
tidal-force|조석력|Tidal Force|천체물리 기본 개념|중력장이 위치에 따라 달라져 천체를 늘이거나 압축하는 힘
schwarzschild-metric|슈바르츠실트 계량|Schwarzschild Metric|천체물리 기본 개념|비회전 구대칭 질량 주변 시공간을 기술하는 일반상대론 해
`;

const difficulties = ['중급', '고급', '심화'];

const terms = rows
  .trim()
  .split('\n')
  .map((line, index) => {
    const [id, koName, enName, category, shortDefinition] = line.split('|');
    const compactAlias = koName.replace(/\s+/g, '');
    const anchorsForCategory = anchors[category];
    const difficulty = difficulties[index % difficulties.length];

    return {
      id: `more-${id}`,
      koName,
      enName,
      aliases:
        compactAlias === koName
          ? [enName.toLowerCase()]
          : [compactAlias, enName.toLowerCase()],
      category,
      shortDefinition: `${shortDefinition}.`,
      deepExplanation: `${koName}(${enName})는 ${category}에서 ${categoryNotes[category]}. 예: ${shortDefinition}라는 특징 때문에 관측 결과를 해석하거나 이론 모형의 가정을 점검할 때 함께 확인한다.`,
      relatedTermIds: anchorsForCategory,
      tags: [category.split(' ')[0], enName.split(' ')[0], difficulty],
      difficulty,
    };
  });

if (terms.length !== 200) {
  throw new Error(`Expected 200 more terms, found ${terms.length}`);
}

await writeFile(outputPath, `${JSON.stringify(terms, null, 2)}\n`, 'utf8');
console.log(`Wrote ${terms.length} terms to ${outputPath}`);
