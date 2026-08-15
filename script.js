const projects = [
  {
    id: 'project-medicheck',
    title: 'Project MediCheck',
    description: 'แพลตฟอร์มบริหารจัดการการนัดหมายทางการแพทย์ที่ถูกออกแบบเพื่อความสะดวกสบายของทั้งฝั่งผู้ใช้บริการและผู้ให้บริการทางสาธารณสุข',
    role: 'UX/UI Design, Prototype, System Design',
    tools: ['Figma', 'Wireframe', 'User flow', 'System Architecture'],
    color: 'from-cyan-500 to-blue-600',
    link: 'https://www.figma.com/design/BoMwMUZvf29znGSyNIm7k0/Project-MediCheck?t=TP9LbysseJbvGd0Z-1',
    image: 'pic/logo_med.png',
    images: Array.from({ length: 13 }, (_, i) => `Project_medicheck/${i + 1}.svg`),
    extra: `แพลตฟอร์มบริหารจัดการการนัดหมายทางการแพทย์ที่ถูกออกแบบมาเพื่อความสะดวกสบายของทั้งฝั่งผู้ใช้บริการและผู้ให้บริการทางสาธารณสุข โดยระบบถูกแบ่งการทำงานออกเป็น 4 ส่วนหลัก ตามประเภทของผู้ใช้งาน:

ผู้ใช้ทั่วไป (ผู้ป่วย): คุณสามารถลงทะเบียนเข้าใช้งานเพื่อค้นหาแพทย์ที่ต้องการ โดยค้นหาจากชื่อแพทย์หรือแผนกที่รักษา และสามารถทำการจองคิวออนไลน์โดยเลือกวันและเวลาที่สะดวก พร้อมระบุอาการเบื้องต้น ระบบจะมีหน้าให้คุณตรวจสอบคิวของตนเอง ดูรายละเอียดการนัดหมายซึ่งจะมี QR Code ประจำคิว รวมถึงสามารถดูข้อมูลยาที่แพทย์สั่งจ่าย และสามารถเปลี่ยนแปลงหรือยกเลิกนัดหมายได้

แพทย์ (Doctor): แพทย์จะมีหน้าจอส่วนตัวเพื่อดูรายการนัดหมายของผู้ป่วยที่เรียงลำดับตามเวลา เมื่อถึงคิวตรวจ แพทย์สามารถดูประวัติคนไข้และอาการเบื้องต้นได้ และหลังจากตรวจเสร็จ แพทย์สามารถจัดรายการยา สั่งจ่ายยา และระบุปริมาณยาให้กับคนไข้แต่ละรายได้โดยตรง

นักบัญชี (Accountant): มีหน้าที่ดูแลเรื่องค่าใช้จ่ายผ่านระบบ โดยสามารถตรวจสอบยอดรวม ยอดค้างชำระ และรายการใบเสร็จทั้งหมดของผู้ป่วย เมื่อผู้ป่วยทำการชำระเงิน นักบัญชีจะกดยืนยันใบเสร็จ ซึ่งขั้นตอนนี้จะถือว่าการนัดหมายเสร็จสมบูรณ์

ผู้ดูแลระบบ (Admin): แอดมินจะมีหน้าแดชบอร์ดสำหรับดูภาพรวมของระบบทั้งหมด เช่น จำนวนผู้ใช้งาน จำนวนแพทย์ และจำนวนการนัดหมายในแต่ละวัน รวมถึงมีหน้าที่จัดการฐานข้อมูล เพิ่ม ลบ หรือแก้ไขบัญชีรายชื่อผู้ใช้งาน`
  },
  {
    id: 'figma-ux-ui-prototype',
    title: 'EzyDine',
    description: 'แพลตฟอร์มบริหารจัดการร้านอาหารที่ช่วยอำนวยความสะดวกทั้งลูกค้าและพนักงาน',
    role: 'UX/UI Design, Product Design, System Design',
    tools: ['Figma', 'Wireframe', 'Product Management'],
    color: 'from-orange-500 to-red-500',
    link: 'https://www.figma.com/design/Vx8ijN8rlLOyweknkDMeGE/Untitled?node-id=0-1&t=bVlF7SoMtblOSUzc-1',
    image: 'pic/logo_ezy.png',
    images: [
      'pic/10.png',
      'pic/12.png',
      'pic/13.png',
      'pic/14.png'
    ],
    extra: `EzyDine เป็นแพลตฟอร์มสำหรับบริหารจัดการร้านอาหารที่ช่วยอำนวยความสะดวกทั้งลูกค้าและพนักงานร้านอาหาร โดยรองรับการจองคิว สั่งอาหาร จัดการโต๊ะ และชำระเงินผ่านแอปพลิเคชัน ระบบแบ่งการทำงานออกเป็น 2 ส่วนหลัก ตามประเภทของผู้ใช้งาน

  ผู้ใช้ทั่วไป (Customer) :

ลูกค้าสามารถสมัครสมาชิกและเข้าสู่ระบบเพื่อใช้งานแอปพลิเคชัน จากนั้นสามารถเลือกดูเมนูอาหารที่แบ่งตามหมวดหมู่ พร้อมดูรายละเอียด ราคา และระบุหมายเหตุเพิ่มเติม เช่น อาการแพ้อาหาร ก่อนเพิ่มรายการลงในตะกร้าและยืนยันการสั่งอาหารได้ทันที

ในกรณีที่ร้านมีลูกค้าหนาแน่น ผู้ใช้สามารถทำการจองคิวออนไลน์เพื่อรับลำดับคิวเข้าร้าน โดยระบบจะแสดงข้อมูลการจองและลำดับคิวปัจจุบัน พร้อมสามารถยกเลิกการจองได้ หากถึงคิว พนักงานจะสแกน QR Code เพื่อเปิดโต๊ะให้ลูกค้าเริ่มสั่งอาหาร

หลังจากยืนยันคำสั่งซื้อ ลูกค้าสามารถตรวจสอบรายการอาหารทั้งหมดในตะกร้า ดูสรุปค่าใช้จ่าย และติดตามสถานะคำสั่งซื้อผ่านระบบแจ้งเตือน เช่น อยู่ระหว่างปรุง ยกเลิกคำสั่งซื้อ หรือชำระเงินเรียบร้อยแล้ว นอกจากนี้ยังสามารถแก้ไขข้อมูลส่วนตัว เช่น Username ได้อีกด้วย

  พนักงานร้านอาหาร (Restaurant Staff) :

พนักงานสามารถจัดการข้อมูลร้านอาหารผ่านระบบ เช่น เพิ่มหรือแก้ไขเมนูอาหาร กำหนดเมนูแนะนำ เปลี่ยนสถานะสินค้าหมด (Sold Out) รวมถึงเพิ่มโต๊ะภายในร้านได้

ด้านการให้บริการ พนักงานสามารถจัดการคิวลูกค้าโดยสแกน QR Code เพื่อรับคิว เปิดโต๊ะ และเรียกลูกค้าตามลำดับ พร้อมจัดสรรโต๊ะว่างให้เหมาะสม รวมถึงสามารถข้ามคิวในกรณีลูกค้าไม่มาแสดงตัวได้

เมื่อมีการสั่งอาหาร ระบบจะแสดงรายการคำสั่งซื้อทั้งหมดเรียงตามเวลา พร้อมรายละเอียดโต๊ะ จำนวนรายการ และราคารวม พนักงานสามารถเพิ่มรายการอาหารภายหลัง ยกเลิกคำสั่งซื้อเมื่อเกิดข้อผิดพลาด หรือยืนยันว่าอาหารเสร็จพร้อมเสิร์ฟได้ เมื่อลูกค้าชำระเงินแล้ว พนักงานจะกดยืนยันการชำระเงินเพื่อปิดบิล รีเซ็ตสถานะโต๊ะ และให้ระบบเรียกคิวลูกค้ารายถัดไปโดยอัตโนมัติ`
  },
  {
    id: 'project-paikanthoe',
    title: 'Project PaiKanThoe',
    description: 'เว็บแอปพลิเคชัน Mobile Web สำหรับแนะนำสถานที่ท่องเที่ยวเชิงธรรมชาติและกิจกรรมกลางแจ้งในประเทศไทย',
    role: 'UI Design, Interaction',
    tools: ['Figma', 'Prototype', 'Mobile UI', 'Ionic', 'Vue.js'],
    color: 'from-fuchsia-500 to-violet-600',
    link: 'https://www.figma.com/design/fUJhi0bfcsbm1yQNUn4HL6/Project-PaiKanThoe?t=sOxCPOe9mFcAYqbS-1',
    image: 'pic/logo_pai.png',
    images: [
      'pic/20.png',
      'pic/21.png'
    ],
    extra: `PaiKanThoe (ไปกันเธอ) เป็นเว็บแอปพลิเคชันสำหรับรวบรวมและแนะนำสถานที่ท่องเที่ยวเชิงธรรมชาติและกิจกรรมกลางแจ้งในประเทศไทย เพื่ออำนวยความสะดวกให้ผู้ใช้งานสามารถค้นหาข้อมูล วางแผนการเดินทาง และแบ่งปันประสบการณ์ผ่านแพลตฟอร์มเดียว โดยระบบแบ่งการทำงานออกเป็น 2 ส่วนหลัก ตามประเภทของผู้ใช้งาน ดังนี้

ผู้ใช้งานทั่วไป (Guest):

- เข้าชมข้อมูลสถานที่ท่องเที่ยวและลานกางเต็นท์
- ค้นหาสถานที่จากชื่อ จังหวัด หรือประเภทของสถานที่
- ดูรายละเอียด รูปภาพ สิ่งอำนวยความสะดวก และตำแหน่งบนแผนที่ผ่าน Google Maps
- อ่านคะแนนและรีวิวจากผู้ใช้งานคนอื่นได้

สมาชิก (Registered User):

- สมัครสมาชิกและเข้าสู่ระบบด้วย Firebase Authentication
- ให้คะแนนสถานที่ในรูปแบบ 1–5 ดาว
- เขียนรีวิว แสดงความคิดเห็น และอัปโหลดรูปภาพประกอบรีวิว
- บันทึกสถานที่ที่สนใจไว้ในรายการโปรด (Favorite) เพื่อกลับมาดูภายหลังได้อย่างสะดวก

ระบบถูกพัฒนาในรูปแบบ Mobile Web Application โดยใช้ Ionic Framework และ Vue.js สำหรับพัฒนาส่วนติดต่อผู้ใช้ (Frontend) ใช้ Firebase Authentication สำหรับระบบสมาชิก และ Firebase Firestore สำหรับจัดเก็บข้อมูลสถานที่ รีวิว และข้อมูลผู้ใช้งาน พร้อมเชื่อมต่อ Google Maps API เพื่อแสดงตำแหน่งสถานที่และช่วยวางแผนการเดินทาง ทำให้ผู้ใช้งานสามารถเข้าถึงข้อมูลได้ทั้งบนคอมพิวเตอร์และอุปกรณ์มือถืออย่างสะดวกและมีประสิทธิภาพ.`
  },
  {
    id: 'project-howtoapp',
    title: 'Project HowToApp',
    description: 'ออกแบบแอปแนะนำขั้นตอนและวิธีการใช้งานในรูปแบบที่เข้าใจง่ายและน่าติดตาม',
    role: 'UX Research, UI Design',
    tools: ['Figma', 'Visual design'],
    color: 'from-amber-500 to-orange-500',
    link: 'https://www.figma.com/design/vcjnnz8I1EPtSXvcEJy19Y/HowToApp?node-id=0-1&t=s1g8wT3VkU05zhgK-1',
    image: 'pic/logo_how.png',
    images: [
      'pic/31.png', 'pic/32.png', 'pic/33.png', 'pic/34.png', 'pic/35.png', 'pic/36.png', 'pic/37.png', 'pic/38.png', 'pic/39.png'
    ],
    extra: `HowToApp เป็นแพลตฟอร์มโซเชียลมีเดียบนอุปกรณ์เคลื่อนที่ (Mobile Application) ที่ถูกออกแบบมาสำหรับการแบ่งปัน เรียนรู้ และพูดคุยเกี่ยวกับขั้นตอนวิธีการทำสิ่งต่างๆ (How-To Guides) โดยเฉพาะ ระบบแบ่งรูปแบบการนำเสนอเนื้อหาออกเป็น 3 รูปแบบหลัก เพื่อตอบสนองความชอบและพฤติกรรมของผู้ใช้ที่หลากหลาย:

Feeds (บทความแนะนำขั้นตอน): บทความสอนวิธีการทำงานต่างๆ ในรูปแบบทีละขั้นตอน (Step-by-Step) ประกอบด้วยข้อความอธิบายที่เข้าใจง่าย รูปภาพประกอบในแต่ละขั้นตอน รวมถึงระบบประเมินความคิดเห็นด้วยการกดถูกใจ (Like) หรือไม่ชอบ (Dislike) และติดแท็กตามประเภทเนื้อหา

Shorts (วิดีโอสั้น): ฟีดวิดีโอแนวตั้งสั้นๆ สำหรับการสอนหรือแนะนำเรื่องต่างๆ แบบเร่งด่วนที่เข้าใจได้ทันที (เช่น วิธีการทำอาหาร หรือทำข้าวผัด) พร้อมระบบตอบสนองแบบเรียลไทม์ เช่น ยอดไลก์ คอมเมนต์ และการโต้ตอบใต้คลิปที่มีสีสันและเป็นกันเอง

Q&A (ถาม-ตอบ): พื้นที่สำหรับชุมชนในการแลกเปลี่ยนข้อสงสัยและช่วยกันตามหาวิธีการแก้ไขปัญหาต่างๆ โดยผู้ตั้งกระทู้สามารถเลือกยอมรับคำตอบที่ถูกต้องหรือมีประโยชน์ที่สุด (Accepted Answer) เพื่อให้ผู้อื่นนำไปใช้งานต่อได้ง่ายขึ้น

นอกจากนี้ แอปพลิเคชันยังมีฟีเจอร์อื่นๆ ที่น่าสนใจ:
- ระบบสร้างเนื้อหา (Create Content): ปุ่มบวก (+) ตรงกลางเมนูหลักที่ช่วยให้ผู้ใช้สร้างทั้งบทความ วิดีโอสั้น หรือตั้งคำถามได้อย่างสะดวก สามารถระบุกลุ่มชุมชนและแท็กที่เกี่ยวข้อง รวมถึงมีระบบกรองเนื้อหาที่เป็นความรุนแรงหรือมีเนื้อหาละเอียดอ่อน (Sensitive Content Toggle)
- ระบบชุมชน (Communities): ค้นหาและเข้าร่วมกลุ่มชุมชนเฉพาะทางที่สนใจ เช่น กลุ่มคริสต์มาส กลุ่มทำอาหาร กลุ่มการ์ตูน Marvel เพื่อแชร์เนื้อหาเฉพาะกลุ่ม
- ระบบโปรไฟล์และตั้งค่าความเป็นส่วนตัว (Profile & Settings): หน้าแสดงผลงานและวิดีโอส่วนตัวของผู้ใช้งาน รวมถึงเมนูการตั้งค่าตัวเลือกเนื้อหาที่ต้องการเห็น สถิติเวลาที่ใช้ในแอปพลิเคชัน และระบบคัดกรองเนื้อหาอ่อนไหว (Sensitive Contents) เพื่อความปลอดภัยสูงสุดของผู้ใช้`
  },
];

const projectGrid = document.getElementById('project-grid');

function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-xl shadow-slate-950/10 transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-brand-400/40 hover:bg-white motion-safe:animate-fade-up dark:border-white/10 dark:bg-slate-900/80 dark:hover:bg-slate-800/90';

  card.innerHTML = `
    <div class="flex items-start gap-4">
      <div class="min-w-0">
        <h3 class="text-xl font-semibold text-slate-950 dark:text-white">${project.title}</h3>
        <p class="mt-3 text-slate-600 dark:text-slate-300">${project.description}</p>
      </div>
    </div>
    <div class="mt-6 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
      <span class="rounded-2xl bg-slate-100/80 px-3 py-1 text-slate-700 dark:bg-slate-800/90 dark:text-slate-200">${project.role}</span>
    </div>
    <div class="mt-5 flex flex-wrap gap-2">
      ${project.tools.map(tool => `<span class="rounded-full bg-slate-200/80 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800/90 dark:text-slate-300">${tool}</span>`).join('')}
    </div>
    <div class="mt-6 flex flex-wrap items-center gap-3">
      ${project.link ? `<a href="${project.link}" target="_blank" rel="noreferrer" class="rounded-full bg-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-purple-300/30 transition hover:bg-purple-700">Open Figma</a>` : ''}
      <a href="project-detail.html?id=${project.id}" class="rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-200/70 transition hover:border-purple-300 hover:text-purple-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-purple-300 dark:hover:text-purple-300">Read more</a>
    </div>
  `;

  return card;
}

function renderProjects() {
  if (!projectGrid) return;
  projectGrid.innerHTML = '';
  projects.forEach(project => {
    projectGrid.appendChild(createProjectCard(project));
  });
}

function formatExtraContent(text) {
  if (!text) return '';

  const blocks = text.trim().split(/\n\s*\n/);

  return blocks.map(block => {
    const lines = block.split('\n').map(line => line.trim()).filter(Boolean);
    if (!lines.length) return '';

    const bulletIndex = lines.findIndex(line => /^[-*]\s+/.test(line));
    if (bulletIndex >= 0) {
      const beforeBullet = lines.slice(0, bulletIndex);
      const bulletLines = lines.slice(bulletIndex);

      const html = [];
      if (beforeBullet.length > 0) {
        html.push(`<p class="leading-8 text-slate-600 dark:text-slate-300">${beforeBullet.join('<br>')}</p>`);
      }

      html.push(`
        <ul class="list-disc space-y-2 pl-6 leading-8 text-slate-600 dark:text-slate-300">
          ${bulletLines.map(line => `<li>${line.replace(/^[-*]\s+/, '')}</li>`).join('')}
        </ul>
      `);

      return html.join('');
    }

    return `<p class="leading-8 text-slate-600 dark:text-slate-300">${lines.join('<br>')}</p>`;
  }).join('');
}

function renderProjectDetail() {
  const detailRoot = document.getElementById('project-detail-root');
  if (!detailRoot) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');
  const project = projects.find(item => item.id === projectId) || projects[0];

  const imagesHtml = project.images && project.images.length > 0
    ? `<div class="mt-12 space-y-6">
        <div class="relative">
            <div class="overflow-hidden rounded-[2rem] border border-slate-200/70 shadow-xl shadow-slate-950/10 dark:border-slate-800">
            <img id="carousel-image" src="${encodeURI(project.images[0])}" alt="Screenshot" class="w-full h-auto object-cover" />
          </div>
          <button id="carousel-prev" class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white dark:bg-slate-800 dark:hover:bg-slate-700 rounded-full p-3 shadow-lg transition z-10">
            <svg class="w-6 h-6 text-slate-950 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <button id="carousel-next" class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white dark:bg-slate-800 dark:hover:bg-slate-700 rounded-full p-3 shadow-lg transition z-10">
            <svg class="w-6 h-6 text-slate-950 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
          <div class="mt-4 flex items-center justify-center gap-2">
            ${project.images.map((_, idx) => `
              <button class="carousel-dot w-2 h-2 rounded-full transition ${idx === 0 ? 'bg-purple-600' : 'bg-slate-300 dark:bg-slate-600'}" data-index="${idx}"></button>
            `).join('')}
          </div>
          <p class="mt-3 text-center text-sm text-slate-500 dark:text-slate-400"><span id="carousel-counter">1</span> / ${project.images.length}</p>
        </div>
      </div>`
    : '';

  const extraParagraphs = formatExtraContent(project.extra);

  const qrCodeHtml = project.id === 'project-medicheck' ? `
        <div class="flex flex-col items-center justify-center">
          <div id="qr-code-container" class="bg-white dark:bg-slate-700 p-4"></div>
          <p class="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">QR Code — ลิงค์โปรเจกต์</p>
        </div>
      ` : '';

  const gridColsClass = project.id === 'project-medicheck' ? 'lg:grid-cols-[1.05fr_0.95fr]' : '';

  detailRoot.innerHTML = `
    <section class="rounded-[2rem] border border-slate-200/70 bg-white/90 p-8 shadow-2xl shadow-slate-950/10 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div class="grid gap-8 ${gridColsClass}">
        <div>
          <p class="text-sm uppercase tracking-[0.3em] text-purple-500 dark:text-purple-300">Project details</p>
          <h1 class="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">${project.title}</h1>
          <div class="mt-4 space-y-4 text-base leading-8 text-slate-600 dark:text-slate-300">
            ${extraParagraphs}
          </div>
          <div class="mt-6 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
            <span class="rounded-2xl bg-slate-100/80 px-3 py-1 text-slate-700 dark:bg-slate-800/90 dark:text-slate-200">${project.role}</span>
          </div>
          <div class="mt-5 flex flex-wrap gap-2">
            ${project.tools.map(tool => `<span class="rounded-full bg-slate-200/80 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800/90 dark:text-slate-300">${tool}</span>`).join('')}
          </div>
          <div class="mt-8 flex flex-wrap gap-3">
            ${project.link ? `<a href="${project.link}" target="_blank" rel="noreferrer" class="rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700">Open Figma</a>` : ''}
            <a href="index.html#portfolio" class="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-purple-300 hover:text-purple-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">กลับหน้าหลัก</a>
          </div>
        </div>
        ${qrCodeHtml}
      </div>
    </section>
    ${imagesHtml}
  `;

  // Generate QR Code only for MediCheck project
  if (project.id === 'project-medicheck') {
    setTimeout(() => {
      const qrContainer = document.getElementById('qr-code-container');
      if (qrContainer) {
        qrContainer.innerHTML = ''; // Clear previous QR code
        new QRCode(qrContainer, {
          text: 'https://medicheck.wisitdev.com/',
          width: 256,
          height: 256,
          colorDark: '#000000',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.H
        });
      }
    }, 0);
  }

  // Carousel functionality
  if (project.images && project.images.length > 0) {
    let currentIndex = 0;
    const carouselImage = document.getElementById('carousel-image');
    const carouselCounter = document.getElementById('carousel-counter');
    const carouselPrev = document.getElementById('carousel-prev');
    const carouselNext = document.getElementById('carousel-next');
    const carouselDots = document.querySelectorAll('.carousel-dot');

    const updateCarousel = (index) => {
      currentIndex = index;
      carouselImage.src = encodeURI(project.images[currentIndex]);
      carouselCounter.textContent = currentIndex + 1;
      carouselDots.forEach((dot, idx) => {
        if (idx === currentIndex) {
          dot.classList.remove('bg-slate-300', 'dark:bg-slate-600');
          dot.classList.add('bg-purple-600');
        } else {
          dot.classList.remove('bg-purple-600');
          dot.classList.add('bg-slate-300', 'dark:bg-slate-600');
        }
      });
    };

    carouselPrev.addEventListener('click', () => {
      const newIndex = (currentIndex - 1 + project.images.length) % project.images.length;
      updateCarousel(newIndex);
    });

    carouselNext.addEventListener('click', () => {
      const newIndex = (currentIndex + 1) % project.images.length;
      updateCarousel(newIndex);
    });

    carouselDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => updateCarousel(idx));
    });
  }
}

function initCertificateGallery() {
  const modal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  const modalCaption = document.getElementById('modal-caption');
  const closeBtn = document.getElementById('modal-close');

  if (!modal || !modalImage || !modalCaption || !closeBtn) return;

  function openModal(src, title) {
    modalImage.src = encodeURI(src);
    modalImage.alt = title;
    modalCaption.textContent = title;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modalImage.src = '';
  }

  document.querySelectorAll('.certificate-thumb, .certificate-view').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.image;
      const title = el.dataset.title || 'Certificate image';
      if (!src) return;
      openModal(src, title);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', event => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderProjectDetail();
  initCertificateGallery();
});
