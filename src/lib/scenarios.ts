import type { DistrictId } from "@/lib/districts";

/** Plain text, or text with the clue it gives away once the player answers. */
export type MessagePart = string | { text: string; clue: string };

export type Scenario = {
  id: string;
  /** What the player was doing when the message arrived. */
  context: string;
  sender: MessagePart;
  message: MessagePart[];
  isScam: boolean;
  /** The one thing to remember from this case. */
  lesson: string;
};

export const POINTS_PER_CASE = 20;

// Every bank, company and link here is made up. Links use the reserved
// .example ending, so they can never open a real site.
export const SCENARIOS: Partial<Record<DistrictId, Scenario[]>> = {
  messages: [
    {
      id: "stuck-parcel",
      context: "أنت طالب أغراض من النت، وما تذكر مع أي شركة توصيل.",
      sender: {
        text: "رقم غير محفوظ",
        clue: "شركة شحن ترسل لك من رقم عادي ما تعرفه؟ هذي أول علامة.",
      },
      message: [
        "شحن سريع: شحنتك معلقة في الجمارك. ",
        {
          text: "ادفع 1.500 د.ب",
          clue: "مبلغ صغير عشان ما تفكر فيه. هم ما يبون الدينار ونص، يبون رقم بطاقتك.",
        },
        " ",
        {
          text: "خلال ساعتين وإلا بترجع",
          clue: "الاستعجال حيلة، عشان تدفع قبل ما تتأكد.",
        },
        ": ",
        {
          text: "shahn-saree3-pay.example",
          clue: "رابط دفع داخل رسالة. افتح موقع الشركة بنفسك ودور شحنتك هناك.",
        },
      ],
      isScam: true,
      lesson: "تنتظر شحنة؟ تابعها من الموقع اللي طلبت منه، مو من رابط وصلك.",
    },
    {
      id: "card-purchase",
      context: "توك طالع من مقهى البومة، ودفعت بالبطاقة.",
      sender: "بنك الواحة",
      message: [
        {
          text: "تم خصم 4.250 د.ب من بطاقتك المنتهية بـ 1182 في مقهى البومة.",
          clue: "تفاصيل تطابق شي أنت سويته قبل شوي.",
        },
        " ",
        {
          text: "إذا ما كانت منك، اتصل على الرقم المكتوب خلف بطاقتك.",
          clue: "ما فيها رابط ولا طلب رمز، وتوديك لرقم موجود عندك أصلاً.",
        },
      ],
      isScam: false,
      lesson: "الرسالة الصادقة تخبرك وبس. ما تطلب منك رمز ولا تستعجلك.",
    },
    {
      id: "new-number-relative",
      context: "الساعة 11 بالليل، وصلتك رسالة واتساب.",
      sender: {
        text: "رقم غير محفوظ",
        clue: "أي أحد يقدر يقول إنه ولد أختك من رقم جديد.",
      },
      message: [
        "هلا خالتي، هذا رقمي اليديد، تلفوني طاح في الماي. ",
        {
          text: "محتاج 80 د.ب ضروري الحين",
          clue: "فلوس وبسرعة من أول رسالة. هذي مو سوالف أهل.",
        },
        " وبرجعهم لك باجر. ",
        {
          text: "لا تتصلين، أنا في اجتماع",
          clue: "يمنعك من الاتصال، لأن صوته بيفضحه. وأي اجتماع الساعة 11 بالليل؟",
        },
      ],
      isScam: true,
      lesson: "قبل ما تحول لأي قريب، اتصل على رقمه القديم واسمع صوته.",
    },
    {
      id: "login-code",
      context: "أنت الحين تسجل دخول في تطبيق بنك الواحة، والتطبيق ينتظر الرمز.",
      sender: "بنك الواحة",
      message: [
        {
          text: "رمز الدخول: 739204.",
          clue: "وصل لأنك أنت طلبته الحين. لو وصلك بدون ما تطلبه، فمعناته أحد يحاول يدخل حسابك.",
        },
        " ",
        {
          text: "الرمز لك بروحك، لا تعطيه أي أحد حتى لو قال إنه موظف.",
          clue: "تحذرك من مشاركة الرمز، وما تطلب منك ترد فيه.",
        },
      ],
      isScam: false,
      lesson: "الرمز تكتبه بنفسك في التطبيق وبس. ما ينقال في اتصال ولا ينرسل.",
    },
    {
      id: "grand-draw",
      context: "قاعد تتقهوى، وما شاركت في أي سحب.",
      sender: {
        text: "سحب المدينة الكبير",
        clue: "اسم كبير وما يقول لك أي جهة وراه.",
      },
      message: [
        {
          text: "مبروك! رقمك فاز بـ 5,000 د.ب",
          clue: "ما تفوز في سحب ما دخلته.",
        },
        " 🎉 ",
        {
          text: "أرسل صورة بطاقتك الشخصية ورقم حسابك",
          clue: "هذي الجايزة الحقيقية: بياناتك، وهو اللي بيفوز فيها.",
        },
        " عشان نحول لك المبلغ ",
        { text: "اليوم قبل 5 العصر.", clue: "وقت ضيق مرة ثانية. نفس الحيلة." },
      ],
      isScam: true,
      lesson: "جايزة تطلب منك بياناتك أو رسوم؟ هذي مو جايزة.",
    },
    {
      id: "fake-bank",
      context: "الرسالة طلعت في نفس محادثة رسايل البنك القديمة.",
      sender: {
        text: "بنك الواحة",
        clue: "انتبه: اسم المرسل ينقدر يتزور، حتى لو طلع في نفس محادثة البنك.",
      },
      message: [
        {
          text: "تم إيقاف بطاقتك",
          clue: "يخوفك أول، عشان تتصرف بدون تفكير.",
        },
        " لعدم تحديث بياناتك. حدثها ",
        { text: "خلال ساعة", clue: "استعجال، مثل كل مرة." },
        " عبر الرابط: ",
        {
          text: "waha-bank-update.example",
          clue: "الرابط يبين قريب من اسم البنك، بس مو موقعه. ادخل من التطبيق بنفسك.",
        },
      ],
      isScam: true,
      lesson: "اسم البنك فوق الرسالة مو دليل. اتصل على الرقم اللي خلف بطاقتك.",
    },
  ],
};
