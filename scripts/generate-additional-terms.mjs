import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outputPath = join(root, 'src', 'data', 'additionalTerms.json');

const anchors = {
  '태양계와 천체': ['planet', 'comet', 'exoplanet'],
  '별과 항성진화': ['main-sequence', 'supernova', 'neutron-star'],
  '은하와 성간물질': ['galaxy', 'interstellar-medium', 'dark-matter-halo'],
  우주론: ['big-bang', 'lambda-cdm', 'cosmic-web'],
  관측천문학: ['spectroscopy', 'photometry', 'sky-survey'],
  '천체물리 기본 개념': ['gravity', 'blackbody-radiation', 'plasma'],
};

const categoryNotes = {
  '태양계와 천체': '태양계의 형성과 동역학을 더 세밀하게 읽게 해준다',
  '별과 항성진화': '별의 탄생과 죽음이 물질 순환으로 이어지는 과정을 설명한다',
  '은하와 성간물질': '은하가 별의 집합을 넘어 진화하는 물리계임을 보여준다',
  우주론: '우주의 큰 규모 역사와 성분을 관측량으로 연결한다',
  관측천문학: '망원경과 자료가 물리량으로 바뀌는 과정을 이해하게 한다',
  '천체물리 기본 개념': '서로 다른 천문 현상을 같은 물리 언어로 묶어준다',
};

const rows = `
trojan-asteroid|트로이 소행성|Trojan Asteroid|태양계와 천체|행성의 라그랑주점 근처에서 행성과 비슷한 궤도로 태양을 도는 소행성 무리
centaur-object|켄타우루스 천체|Centaur Object|태양계와 천체|목성과 해왕성 사이를 불안정한 궤도로 도는 얼음 소천체
scattered-disk|산란원반|Scattered Disk|태양계와 천체|해왕성의 중력 산란으로 길쭉하고 기울어진 궤도를 갖는 외태양계 소천체 영역
trans-neptunian-object|해왕성 바깥 천체|Trans-Neptunian Object|태양계와 천체|해왕성 궤도보다 먼 곳에서 태양을 도는 소천체의 총칭
minor-planet|소천체|Minor Planet|태양계와 천체|행성이나 혜성으로 분류되지 않는 태양계의 작은 천체
near-earth-object|근지구천체|Near-Earth Object|태양계와 천체|궤도가 지구 근처를 지나 충돌 위험 평가 대상이 되는 소행성이나 혜성
potentially-hazardous-asteroid|잠재위험소행성|Potentially Hazardous Asteroid|태양계와 천체|지구 궤도 가까이 접근하며 크기가 충분히 커 감시가 필요한 소행성
meteor-shower|유성우|Meteor Shower|태양계와 천체|혜성이나 소행성 잔해가 지구 대기와 만나 많은 유성이 한 방향에서 나타나는 현상
radiant|복사점|Radiant|태양계와 천체|유성우의 유성들이 하늘의 한 점에서 퍼져 나오는 것처럼 보이는 지점
zodiacal-light|황도광|Zodiacal Light|태양계와 천체|태양계 안쪽 먼지가 햇빛을 산란해 황도 부근에 희미하게 보이는 빛
interplanetary-dust|행성간 먼지|Interplanetary Dust|태양계와 천체|행성 사이 공간에 퍼져 있는 작은 먼지 입자
solar-nebula|태양성운|Solar Nebula|태양계와 천체|태양과 행성들이 형성된 원시 가스와 먼지 원반
protoplanetary-disk|원시행성계원반|Protoplanetary Disk|태양계와 천체|젊은 별 주위를 돌며 행성 형성 재료를 제공하는 가스와 먼지 원반
planetesimal|미행성체|Planetesimal|태양계와 천체|행성 형성 과정에서 충돌과 합체로 성장하는 작은 고체 천체
protoplanet|원시행성|Protoplanet|태양계와 천체|미행성체들이 모여 행성으로 성장하는 중간 단계의 큰 천체
frost-line|동결선|Frost Line|태양계와 천체|원시 원반에서 물과 휘발성 물질이 얼음으로 남을 수 있는 거리 경계
gas-giant|거대가스행성|Gas Giant|태양계와 천체|수소와 헬륨이 풍부하고 단단한 표면이 없는 거대한 행성
ice-giant|거대얼음행성|Ice Giant|태양계와 천체|물, 암모니아, 메탄 같은 휘발성 물질 비중이 큰 거대 행성
terrestrial-planet|지구형 행성|Terrestrial Planet|태양계와 천체|암석과 금속으로 이루어진 비교적 작은 고체 행성
super-earth|슈퍼지구|Super-Earth|태양계와 천체|지구보다 크지만 해왕성보다는 작은 외계행성 범주
mini-neptune|미니해왕성|Mini-Neptune|태양계와 천체|두꺼운 대기와 휘발성 물질을 가진 작은 해왕성형 외계행성
hot-jupiter|뜨거운 목성|Hot Jupiter|태양계와 천체|별 가까이에서 매우 짧은 주기로 도는 거대가스 외계행성
rogue-planet|떠돌이 행성|Rogue Planet|태양계와 천체|별에 묶이지 않고 은하 공간을 떠도는 행성질량 천체
moon|위성|Moon|태양계와 천체|행성이나 왜행성 주위를 도는 자연 천체
regular-satellite|규칙위성|Regular Satellite|태양계와 천체|행성 적도면 근처에서 순행하는 안정적 위성
irregular-satellite|불규칙위성|Irregular Satellite|태양계와 천체|기울거나 역행하는 궤도를 가진 포획 기원 가능성이 큰 위성
cryovolcanism|저온화산활동|Cryovolcanism|태양계와 천체|녹은 암석 대신 물, 암모니아, 메탄 같은 물질이 분출되는 외태양계 화산활동
subsurface-ocean|지하해양|Subsurface Ocean|태양계와 천체|얼음 지각 아래 액체 물이 존재할 가능성이 있는 바다
tidal-heating|조석가열|Tidal Heating|태양계와 천체|조석 변형으로 천체 내부에 열이 생기는 과정
hill-sphere|힐 구|Hill Sphere|태양계와 천체|작은 천체가 큰 천체의 중력 속에서도 위성을 붙잡을 수 있는 영역
lagrange-point|라그랑주점|Lagrange Point|태양계와 천체|두 큰 천체의 중력과 공전 효과가 균형을 이뤄 작은 천체가 머물기 쉬운 위치
mean-motion-resonance|평균운동공명|Mean-Motion Resonance|태양계와 천체|천체들의 평균 공전 운동이 정수비로 반복되어 궤도 진화에 영향을 주는 상태
secular-resonance|장주기 공명|Secular Resonance|태양계와 천체|궤도 타원의 방향 변화 같은 느린 운동이 서로 맞물리는 공명
asteroid-family|소행성족|Asteroid Family|태양계와 천체|공통 충돌 기원을 가진 것으로 보이는 비슷한 궤도의 소행성 집단
stellar-nursery|별 탄생 영역|Stellar Nursery|별과 항성진화|새로운 별들이 집단적으로 형성되는 조밀한 가스와 먼지 영역
t-tauri-star|황소자리 T형 별|T Tauri Star|별과 항성진화|원시별 단계를 지나 주계열에 도달하기 전의 젊고 변광이 심한 별
herbig-ae-be-star|허빅 AeBe 별|Herbig Ae/Be Star|별과 항성진화|중간질량 별의 주계열 이전 단계로 강한 방출선과 원반을 보이는 별
pre-main-sequence-star|주계열 전 별|Pre-Main-Sequence Star|별과 항성진화|핵융합 안정화 전 중력수축으로 빛나는 젊은 별
zero-age-main-sequence|영년주계열|Zero-Age Main Sequence|별과 항성진화|별이 중심 수소 핵융합으로 막 안정된 주계열 시작 위치
red-dwarf|적색왜성|Red Dwarf|별과 항성진화|질량이 작고 어두우며 수명이 매우 긴 차가운 주계열성
blue-giant|청색거성|Blue Giant|별과 항성진화|표면온도가 높고 매우 밝은 무거운 별
supergiant|초거성|Supergiant|별과 항성진화|무거운 별이 진화해 매우 큰 반지름과 높은 광도를 가진 단계
hypergiant|극대거성|Hypergiant|별과 항성진화|질량 손실이 심하고 매우 불안정한 최상위 광도의 거대한 별
wolf-rayet-star|울프-레이에별|Wolf-Rayet Star|별과 항성진화|강한 항성풍으로 외피가 벗겨진 뜨겁고 무거운 진화한 별
asymptotic-giant-branch|점근거성가지|Asymptotic Giant Branch|별과 항성진화|저중간질량 별이 말기에 이중 껍질 핵융합과 강한 질량 손실을 겪는 단계
horizontal-branch|수평가지|Horizontal Branch|별과 항성진화|헬륨 핵융합을 하는 오래된 별들이 HR도에서 이루는 분포
red-clump|적색덩어리|Red Clump|별과 항성진화|헬륨 핵융합 중인 중저질량 별들이 HR도에서 모이는 영역
blue-straggler|청색낙오성|Blue Straggler|별과 항성진화|성단 나이에 비해 더 젊고 무거운 별처럼 보이는 별
binary-star|쌍성|Binary Star|별과 항성진화|두 별이 서로의 공통질량중심을 도는 항성계
eclipsing-binary|식쌍성|Eclipsing Binary|별과 항성진화|두 별이 서로를 가리며 주기적 밝기 변화를 보이는 쌍성
spectroscopic-binary|분광쌍성|Spectroscopic Binary|별과 항성진화|스펙트럼선의 주기적 이동으로 존재가 확인되는 쌍성
contact-binary|접촉쌍성|Contact Binary|별과 항성진화|두 별의 외피가 서로 닿거나 공유되는 쌍성계
x-ray-binary|X선 쌍성|X-ray Binary|별과 항성진화|중성자별이나 블랙홀이 동반성 물질을 강착하며 X선을 내는 쌍성계
cataclysmic-variable|격변변광성|Cataclysmic Variable|별과 항성진화|백색왜성이 동반성에서 물질을 받아 급격한 밝기 변화를 보이는 계
nova|신성|Nova|별과 항성진화|백색왜성 표면에 쌓인 수소가 폭발적으로 핵융합하며 밝아지는 현상
type-ia-supernova|Ia형 초신성|Type Ia Supernova|별과 항성진화|백색왜성의 열핵폭주로 발생해 거리 측정에 쓰이는 초신성
core-collapse-supernova|중심붕괴 초신성|Core-Collapse Supernova|별과 항성진화|무거운 별의 중심핵이 붕괴하며 일어나는 초신성
supernova-remnant|초신성잔해|Supernova Remnant|별과 항성진화|초신성 폭발 뒤 팽창하는 가스와 충격파 구조
black-hole-binary|블랙홀 쌍성|Black Hole Binary|별과 항성진화|두 블랙홀이 서로 공전하거나 블랙홀이 별과 짝을 이룬 계
stellar-mass-black-hole|항성질량 블랙홀|Stellar-Mass Black Hole|별과 항성진화|무거운 별의 죽음으로 형성되는 수 배에서 수십 배 태양질량 블랙홀
intermediate-mass-black-hole|중간질량 블랙홀|Intermediate-Mass Black Hole|별과 항성진화|항성질량과 초대질량 사이 질량을 가진 것으로 탐색 중인 블랙홀
pair-instability-supernova|쌍불안정성 초신성|Pair-Instability Supernova|별과 항성진화|극도로 무거운 별에서 전자-양전자 쌍 생성이 압력을 낮춰 일어나는 폭발
stellar-remnant|항성잔해|Stellar Remnant|별과 항성진화|별이 진화와 죽음을 거친 뒤 남기는 백색왜성, 중성자별, 블랙홀 같은 잔여 천체
initial-mass-function|초기질량함수|Initial Mass Function|별과 항성진화|태어나는 별들의 질량 분포를 나타내는 함수
mass-luminosity-relation|질량-광도 관계|Mass-Luminosity Relation|별과 항성진화|주계열성의 질량과 광도가 강하게 연결되는 경험적 관계
stellar-population|항성종족|Stellar Population|별과 항성진화|나이와 화학 조성이 비슷한 별 집단을 구분하는 개념
population-iii-star|종족 III 별|Population III Star|별과 항성진화|초기 우주에서 거의 금속이 없이 태어난 첫 세대 별로 추정되는 대상
galactic-bulge|은하 팽대부|Galactic Bulge|은하와 성간물질|은하 중심부에 별들이 조밀하게 모인 둥근 성분
galactic-disk|은하 원반|Galactic Disk|은하와 성간물질|나선은하에서 별과 가스가 납작하게 분포하는 회전 성분
thin-disk|얇은 원반|Thin Disk|은하와 성간물질|젊은 별과 가스가 많이 포함된 은하 원반의 얇은 성분
thick-disk|두꺼운 원반|Thick Disk|은하와 성간물질|더 오래되고 높이 퍼진 별들로 이루어진 은하 원반 성분
barred-spiral-galaxy|막대나선은하|Barred Spiral Galaxy|은하와 성간물질|중심부에 막대 구조가 있고 그 끝에서 나선팔이 이어지는 은하
lenticular-galaxy|렌즈형은하|Lenticular Galaxy|은하와 성간물질|원반은 있지만 뚜렷한 나선팔과 활발한 별 형성이 약한 은하
dwarf-galaxy|왜소은하|Dwarf Galaxy|은하와 성간물질|별 수와 질량이 작은 은하
ultra-diffuse-galaxy|초확산은하|Ultra-Diffuse Galaxy|은하와 성간물질|크기는 크지만 표면밝기가 매우 낮아 희미한 은하
starburst-galaxy|폭발적 별형성 은하|Starburst Galaxy|은하와 성간물질|짧은 시간에 매우 높은 별 형성률을 보이는 은하
luminosity-function|광도함수|Luminosity Function|은하와 성간물질|천체들의 밝기별 개수 분포를 나타내는 함수
mass-to-light-ratio|질량대광도비|Mass-to-Light Ratio|은하와 성간물질|천체계의 질량을 빛의 양과 비교한 비율
galaxy-cluster|은하단|Galaxy Cluster|은하와 성간물질|수백에서 수천 개의 은하가 중력으로 묶인 거대한 구조
galaxy-group|은하군|Galaxy Group|은하와 성간물질|은하단보다 작은 규모의 은하 집단
local-group|국부은하군|Local Group|은하와 성간물질|우리 은하와 안드로메다은하 등을 포함한 가까운 은하 집단
intracluster-medium|은하단내매질|Intracluster Medium|은하와 성간물질|은하단 내부를 채운 매우 뜨거운 희박한 플라스마
ram-pressure-stripping|램압력 박리|Ram Pressure Stripping|은하와 성간물질|은하가 은하단 가스를 지나며 내부 가스를 잃는 과정
tidal-tail|조석꼬리|Tidal Tail|은하와 성간물질|은하 상호작용으로 별과 가스가 길게 끌려 나온 구조
galaxy-merger|은하 병합|Galaxy Merger|은하와 성간물질|두 은하가 중력 상호작용으로 합쳐지는 과정
minor-merger|소규모 병합|Minor Merger|은하와 성간물질|큰 은하가 작은 은하를 흡수하는 은하 병합
major-merger|대규모 병합|Major Merger|은하와 성간물질|비슷한 질량의 은하들이 강하게 상호작용해 합쳐지는 사건
active-galaxy|활동은하|Active Galaxy|은하와 성간물질|중심핵 활동이 은하 전체 밝기에 큰 영향을 주는 은하
seyfert-galaxy|세이퍼트은하|Seyfert Galaxy|은하와 성간물질|밝은 핵과 강한 방출선을 가진 가까운 활동은하
radio-galaxy|전파은하|Radio Galaxy|은하와 성간물질|강한 전파 제트와 로브를 보이는 활동은하
blazar|블레이자|Blazar|은하와 성간물질|상대론적 제트가 지구 방향을 향한 활동은하핵
jet|제트|Jet|은하와 성간물질|강착 천체 주변에서 좁고 빠르게 뿜어져 나오는 입자 흐름
feedback|피드백|Feedback|은하와 성간물질|별 형성이나 블랙홀 활동이 주변 가스의 냉각과 별 형성을 조절하는 과정
metal-enrichment|금속풍부화|Metal Enrichment|은하와 성간물질|별과 초신성이 만든 무거운 원소가 성간 및 은하간 공간에 퍼지는 과정
intergalactic-medium|은하간매질|Intergalactic Medium|은하와 성간물질|은하 사이 공간에 존재하는 희박한 가스와 플라스마
circumgalactic-medium|은하주변매질|Circumgalactic Medium|은하와 성간물질|은하와 은하간매질 사이를 잇는 헤일로 가스
lyman-alpha-forest|라이먼 알파 숲|Lyman-Alpha Forest|은하와 성간물질|먼 퀘이사 스펙트럼에 나타나는 중성수소 흡수선들의 집합
neutral-hydrogen|중성수소|Neutral Hydrogen|은하와 성간물질|이온화되지 않은 수소 원자로 21cm 전파선 관측의 대상
twenty-one-cm-line|21cm 선|21 cm Line|은하와 성간물질|중성수소의 초미세 전이에 의해 생기는 전파 스펙트럼선
dark-nebula|암흑성운|Dark Nebula|은하와 성간물질|먼지와 차가운 가스가 뒤쪽 빛을 가려 어둡게 보이는 성운
reflection-nebula|반사성운|Reflection Nebula|은하와 성간물질|주변 별빛을 먼지가 산란해 푸르게 보이는 성운
emission-nebula|방출성운|Emission Nebula|은하와 성간물질|전리된 가스가 특정 파장의 빛을 내며 빛나는 성운
cosmological-principle|우주론 원리|Cosmological Principle|우주론|충분히 큰 규모에서 우주는 어느 방향과 위치에서도 비슷하다는 가정
homogeneity|균질성|Homogeneity|우주론|큰 규모에서 물질 분포가 위치에 따라 평균적으로 같다는 성질
isotropy|등방성|Isotropy|우주론|큰 규모에서 우주가 모든 방향으로 평균적으로 비슷하게 보이는 성질
scale-factor|척도인자|Scale Factor|우주론|우주 팽창에 따라 거리 척도가 시간에 따라 어떻게 변하는지 나타내는 함수
friedmann-equation|프리드만 방정식|Friedmann Equation|우주론|우주의 팽창률과 에너지 성분 사이의 관계를 주는 일반상대론 방정식
hubble-constant|허블상수|Hubble Constant|우주론|현재 우주의 팽창률을 나타내는 값
hubble-tension|허블상수 긴장|Hubble Tension|우주론|초기 우주와 가까운 우주 방법으로 구한 허블상수 값이 어긋나는 문제
critical-density|임계밀도|Critical Density|우주론|우주의 공간 곡률을 가르는 기준이 되는 평균 밀도
omega-parameter|밀도매개변수|Density Parameter|우주론|각 우주 성분의 밀도를 임계밀도와 비교한 무차원 값
cosmological-constant|우주상수|Cosmological Constant|우주론|시공간 자체의 에너지 밀도처럼 작용하는 암흑에너지의 단순한 형태
equation-of-state|상태방정식 매개변수|Equation-of-State Parameter|우주론|우주 성분의 압력과 에너지 밀도 관계를 나타내는 값
matter-dominated-era|물질지배시대|Matter-Dominated Era|우주론|우주의 팽창 동역학에서 물질 밀도가 주도적이던 시기
radiation-dominated-era|복사지배시대|Radiation-Dominated Era|우주론|초기 우주에서 복사 에너지가 팽창 동역학을 지배하던 시기
dark-energy-dominated-era|암흑에너지 지배시대|Dark-Energy-Dominated Era|우주론|암흑에너지가 우주 팽창을 주도해 가속 팽창이 두드러지는 시대
matter-power-spectrum|물질파워스펙트럼|Matter Power Spectrum|우주론|우주 밀도 요동의 크기가 공간 규모에 따라 어떻게 분포하는지 나타낸 함수
primordial-fluctuation|원시요동|Primordial Fluctuation|우주론|초기 우주에서 구조 형성의 씨앗이 된 아주 작은 밀도 차이
scalar-spectral-index|스칼라 스펙트럼 지수|Scalar Spectral Index|우주론|원시 밀도 요동의 규모 의존성을 나타내는 매개변수
tensor-mode|텐서모드|Tensor Mode|우주론|초기 우주 중력파가 남길 수 있는 편광 요동 성분
b-mode-polarization|B모드 편광|B-Mode Polarization|우주론|CMB 편광에서 소용돌이형 패턴으로 나타나는 성분
reionization|재전리|Reionization|우주론|첫 별과 은하의 빛이 우주 중성수소를 다시 이온화한 시기
dark-ages|우주 암흑시대|Cosmic Dark Ages|우주론|재결합 이후 첫 별이 태어나기 전 빛나는 천체가 거의 없던 시기
first-light|첫빛|First Light|우주론|초기 우주에서 첫 별과 은하가 빛을 내기 시작한 시기
large-scale-structure|거대구조|Large-Scale Structure|우주론|은하와 은하단이 우주적 규모에서 이루는 큰 구조
void|공허|Void|우주론|은하가 매우 드물게 분포하는 우주 거대구조의 빈 영역
filament|필라멘트|Filament|우주론|은하와 암흑물질이 실처럼 길게 이어진 거대구조
weak-lensing|약한 중력렌즈|Weak Lensing|우주론|많은 은하 이미지의 미세한 왜곡을 통계적으로 분석해 질량 분포를 추정하는 방법
strong-lensing|강한 중력렌즈|Strong Lensing|우주론|질량이 큰 렌즈가 배경 천체의 여러 이미지나 호를 만드는 현상
cosmic-shear|우주 전단|Cosmic Shear|우주론|대규모 질량 분포가 먼 은하 모양에 남기는 약한 렌즈 왜곡
sunyaev-zeldovich-effect|수냐예프-젤도비치 효과|Sunyaev-Zeldovich Effect|우주론|은하단의 뜨거운 전자가 CMB 광자 에너지를 바꾸는 현상
gravitational-wave-background|중력파 배경|Gravitational-Wave Background|우주론|많은 중력파원이 겹쳐 만든 확률적 배경 신호
multiverse|다중우주|Multiverse|우주론|우리 우주 밖 다른 우주들의 가능성을 논의하는 이론적 개념
far-infrared-astronomy|원적외선 천문학|Far-Infrared Astronomy|관측천문학|차가운 먼지와 별 형성 영역을 긴 적외선 파장으로 연구하는 분야
ultraviolet-astronomy|자외선 천문학|Ultraviolet Astronomy|관측천문학|뜨거운 별, 성간가스, 활동은하핵을 자외선으로 관측하는 분야
x-ray-astronomy|X선 천문학|X-ray Astronomy|관측천문학|고온 플라스마와 강착 천체가 내는 X선을 관측하는 분야
gamma-ray-astronomy|감마선 천문학|Gamma-Ray Astronomy|관측천문학|가장 높은 에너지의 광자로 폭발과 입자 가속 현상을 연구하는 분야
time-domain-astronomy|시간영역 천문학|Time-Domain Astronomy|관측천문학|천체의 밝기와 위치 변화처럼 시간에 따라 달라지는 현상을 추적하는 분야
multi-messenger-astronomy|다중전령 천문학|Multi-Messenger Astronomy|관측천문학|빛, 중력파, 중성미자, 우주선을 함께 사용해 천체 현상을 연구하는 접근
astrometry|천체측량|Astrometry|관측천문학|천체의 위치와 고유운동, 시차를 정밀하게 측정하는 분야
proper-motion|고유운동|Proper Motion|관측천문학|별이 하늘에서 장기간에 걸쳐 실제로 위치를 바꾸어 보이는 운동
radial-velocity|시선속도|Radial Velocity|관측천문학|관측자 방향으로 다가오거나 멀어지는 속도 성분
color-index|색지수|Color Index|관측천문학|두 파장대 등급 차이로 천체의 색과 온도를 나타내는 값
bolometric-correction|볼로메트릭 보정|Bolometric Correction|관측천문학|특정 파장대 밝기를 전체 복사 광도로 바꾸기 위한 보정
filter-band|필터밴드|Filter Band|관측천문학|특정 파장 범위의 빛만 통과시키는 관측 필터 영역
standard-star|표준성|Standard Star|관측천문학|측광이나 분광 보정에 기준으로 쓰는 밝기와 스펙트럼이 잘 알려진 별
calibration|보정|Calibration|관측천문학|기기와 대기 효과를 제거해 관측값을 물리적으로 비교 가능하게 만드는 과정
flat-field|플랫필드|Flat Field|관측천문학|검출기 픽셀 감도 차이를 보정하기 위한 균일한 밝기 자료
dark-frame|다크프레임|Dark Frame|관측천문학|빛을 차단한 채 얻어 검출기의 열잡음과 전자 신호를 보정하는 자료
bias-frame|바이어스프레임|Bias Frame|관측천문학|노출 없이 읽어 검출기 전자 오프셋을 보정하는 자료
point-spread-function|점확산함수|Point Spread Function|관측천문학|점광원이 관측 장비와 대기 때문에 이미지에서 퍼져 보이는 모양
angular-resolution|각분해능|Angular Resolution|관측천문학|하늘에서 가까운 두 대상을 구분할 수 있는 최소 각거리
spectral-resolution|분광분해능|Spectral Resolution|관측천문학|스펙트럼에서 가까운 두 파장을 구분하는 능력
redshift-survey|적색편이 탐사|Redshift Survey|관측천문학|많은 은하의 적색편이를 측정해 3차원 우주 지도를 만드는 관측
transient|천문 과도현상|Astronomical Transient|관측천문학|짧은 시간에 밝기나 모습이 크게 변하는 천체 현상
alert-broker|경보 중개 시스템|Alert Broker|관측천문학|대규모 탐사에서 발견된 과도현상 알림을 분류하고 배포하는 시스템
photometric-redshift|측광적색편이|Photometric Redshift|관측천문학|여러 필터 밝기만으로 추정한 은하의 적색편이
spectroscopic-redshift|분광적색편이|Spectroscopic Redshift|관측천문학|스펙트럼선 위치 이동으로 정밀하게 측정한 적색편이
integral-field-spectroscopy|적분장분광|Integral Field Spectroscopy|관측천문학|하늘의 각 위치마다 스펙트럼을 얻어 3차원 자료 큐브를 만드는 기법
coronagraph|코로나그래프|Coronagraph|관측천문학|밝은 별빛을 가려 주변의 희미한 구조나 행성을 관측하는 장치
adaptive-secondary-mirror|적응 보조거울|Adaptive Secondary Mirror|관측천문학|망원경 보조거울 자체를 빠르게 변형해 대기 왜곡을 보정하는 장치
phase-space|위상공간|Phase Space|천체물리 기본 개념|물체의 위치와 속도를 함께 좌표로 표현한 공간
energy-conservation|에너지 보존|Energy Conservation|천체물리 기본 개념|닫힌 계의 총 에너지가 형태만 바뀔 뿐 일정하게 유지된다는 원리
momentum-conservation|운동량 보존|Momentum Conservation|천체물리 기본 개념|외력이 없을 때 계의 총 운동량이 유지된다는 원리
radiative-transfer|복사전달|Radiative Transfer|천체물리 기본 개념|빛이 물질 속을 지나며 흡수, 방출, 산란되는 과정을 다루는 이론
opacity|불투명도|Opacity|천체물리 기본 개념|물질이 빛을 얼마나 잘 흡수하거나 산란하는지 나타내는 정도
optical-depth|광학깊이|Optical Depth|천체물리 기본 개념|빛이 매질을 통과하며 얼마나 많이 약해지는지 나타내는 무차원 양
mean-free-path|평균자유행로|Mean Free Path|천체물리 기본 개념|입자나 광자가 충돌이나 산란 전 평균적으로 이동하는 거리
thermal-equilibrium|열평형|Thermal Equilibrium|천체물리 기본 개념|에너지 교환이 균형을 이루어 온도 분포가 안정된 상태
local-thermodynamic-equilibrium|국소 열역학 평형|Local Thermodynamic Equilibrium|천체물리 기본 개념|작은 영역에서 물질과 복사가 거의 열평형처럼 행동한다고 보는 근사
jeans-instability|진스 불안정성|Jeans Instability|천체물리 기본 개념|가스구름이 압력으로 버티지 못하고 중력 붕괴를 시작하는 조건
jeans-mass|진스 질량|Jeans Mass|천체물리 기본 개념|중력 붕괴가 일어나기 위한 가스구름의 임계 질량
free-fall-time|자유낙하 시간|Free-Fall Time|천체물리 기본 개념|압력 지지 없이 중력만으로 붕괴하는 데 걸리는 시간척도
sound-speed|음속|Sound Speed|천체물리 기본 개념|매질 안에서 압력 교란이 전달되는 속도
mach-number|마하수|Mach Number|천체물리 기본 개념|물체나 흐름의 속도를 그 매질의 음속과 비교한 값
shock-wave|충격파|Shock Wave|천체물리 기본 개념|초음속 흐름에서 물리량이 급격히 변하는 압축파
turbulence|난류|Turbulence|천체물리 기본 개념|유체나 플라스마 흐름이 불규칙하고 다중 규모 소용돌이를 보이는 상태
magnetohydrodynamics|자기유체역학|Magnetohydrodynamics|천체물리 기본 개념|전도성 유체와 자기장의 결합된 운동을 다루는 이론
synchrotron-radiation|싱크로트론 복사|Synchrotron Radiation|천체물리 기본 개념|상대론적 전자가 자기장 속에서 휘며 내는 비열적 복사
bremsstrahlung|제동복사|Bremsstrahlung|천체물리 기본 개념|전하 입자가 다른 입자의 전기장에 의해 감속될 때 내는 복사
inverse-compton-scattering|역콤프턴 산란|Inverse Compton Scattering|천체물리 기본 개념|고에너지 전자가 저에너지 광자에 에너지를 전달해 광자를 고에너지로 만드는 과정
compton-scattering|콤프턴 산란|Compton Scattering|천체물리 기본 개념|광자와 전자가 충돌하며 에너지와 운동량을 교환하는 산란
degeneracy-pressure|축퇴압|Degeneracy Pressure|천체물리 기본 개념|양자역학적 배타 원리 때문에 생기는 밀도 높은 물질의 압력
electron-degeneracy-pressure|전자 축퇴압|Electron Degeneracy Pressure|천체물리 기본 개념|전자들이 같은 상태를 차지할 수 없어 백색왜성을 지탱하는 압력
neutron-degeneracy-pressure|중성자 축퇴압|Neutron Degeneracy Pressure|천체물리 기본 개념|중성자별 내부에서 중성자들이 만드는 양자역학적 압력
chandrasekhar-limit|찬드라세카르 한계|Chandrasekhar Limit|천체물리 기본 개념|백색왜성이 전자 축퇴압으로 버틸 수 있는 최대 질량
tolman-oppenheimer-volkoff-limit|TOV 한계|Tolman-Oppenheimer-Volkoff Limit|천체물리 기본 개념|중성자별이 안정적으로 존재할 수 있는 최대 질량의 이론적 한계
event-horizon|사건의 지평선|Event Horizon|천체물리 기본 개념|그 안쪽의 사건이 바깥 관측자에게 신호를 보낼 수 없는 경계
ergosphere|에르고스피어|Ergosphere|천체물리 기본 개념|회전 블랙홀 주변에서 시공간 끌림 때문에 정지할 수 없는 영역
frame-dragging|프레임 드래깅|Frame Dragging|천체물리 기본 개념|회전하는 질량이 주변 시공간을 끌고 가는 일반상대론 효과
gravitational-redshift|중력적색편이|Gravitational Redshift|천체물리 기본 개념|강한 중력장에서 빠져나오는 빛의 파장이 길어지는 현상
gravitational-wave|중력파|Gravitational Wave|천체물리 기본 개념|가속하는 질량 분포가 만들어 시공간을 따라 전파되는 파동
chirp-mass|처프질량|Chirp Mass|천체물리 기본 개념|쌍성 병합 중력파의 주파수 변화율을 결정하는 질량 조합
mass-function|질량함수|Mass Function|천체물리 기본 개념|천체 집단에서 질량별 개수 분포를 나타내는 함수
luminosity|광도|Luminosity|천체물리 기본 개념|천체가 단위 시간에 방출하는 전체 에너지
flux|플럭스|Flux|천체물리 기본 개념|단위 면적에 도달하는 에너지 흐름의 양
surface-brightness|표면밝기|Surface Brightness|천체물리 기본 개념|하늘의 단위 면적당 퍼져 보이는 밝기
proper-distance|고유거리|Proper Distance|천체물리 기본 개념|특정 우주 시간에서 두 지점 사이를 잰 실제 공간 거리
comoving-distance|공동이동거리|Comoving Distance|천체물리 기본 개념|우주 팽창을 떼어내고 함께 움직이는 좌표에서 정의한 거리
lookback-time|되돌아보기 시간|Lookback Time|천체물리 기본 개념|천체에서 나온 빛이 우리에게 도달하기까지 걸린 시간
` ;

const difficulties = ['중급', '고급', '심화'];

const terms = rows
  .trim()
  .split('\n')
  .map((line, index) => {
    const [id, koName, enName, category, shortDefinition] = line.split('|');
    const anchorsForCategory = anchors[category];
    const alias = koName.replaceAll(' ', '');

    return {
      id: `extra-${id}`,
      koName,
      enName,
      aliases: alias === koName ? [enName.toLowerCase()] : [alias, enName.toLowerCase()],
      category,
      shortDefinition: `${shortDefinition}.`,
      deepExplanation: `${koName}(${enName})는 ${category}에서 ${categoryNotes[category]}. 예: ${shortDefinition}라는 점 때문에 관측 자료를 해석하거나 형성 과정을 비교할 때 자주 함께 검토된다.`,
      relatedTermIds: anchorsForCategory,
      tags: [category.split(' ')[0], enName.split(' ')[0], difficulties[index % difficulties.length]],
      difficulty: difficulties[index % difficulties.length],
    };
  });

if (terms.length !== 200) {
  throw new Error(`Expected 200 additional terms, found ${terms.length}`);
}

await writeFile(outputPath, `${JSON.stringify(terms, null, 2)}\n`, 'utf8');
console.log(`Wrote ${terms.length} terms to ${outputPath}`);
