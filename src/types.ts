export interface SiteData {
  couple: {
    groom: string;
    bride: string;
    date: string;
    tagline: string;
    heroImageUrl: string;
  };
  story: {
    title: string;
    content: string[];
    imageUrl: string;
    quote: string;
  };
  gallery: {
    images: string[];
  };
  details: {
    date: string;
    time: string;
    venue: string;
    address: string;
    mapUrl: string;
    dressStyle: string;
    dressTheme: string;
  };
}

export const defaultSiteData: SiteData = {
  couple: {
    groom: "Japz",
    bride: "Khaimook",
    date: "Saturday, 14 February 2026",
    tagline: "Are getting married",
    heroImageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2069",
  },
  story: {
    title: "Our Story",
    content: [
      "ทุกอย่างเริ่มต้นขึ้นเมื่อ 5 ปีก่อน... เราพบกันในวันที่ฝนตกพรำๆ ที่ร้านกาแฟเล็กๆ แห่งหนึ่ง ความบังเอิญในวันนั้นกลายเป็นจุดเริ่มต้นของความรักที่สวยงาม",
      "จากเพื่อนร่วมงาน กลายเป็นเพื่อนสนิท และกลายเป็นคนสำคัญที่สุดในชีวิต เราผ่านเรื่องราวมากมายมาด้วยกัน ทั้งรอยยิ้มและน้ำตา แต่สิ่งหนึ่งที่ไม่เคยเปลี่ยนคือเรามีกันและกันเสมอ",
      "วันนี้เราพร้อมแล้วที่จะเริ่มต้นบทใหม่ของชีวิตคู่ และอยากให้ทุกคนมาร่วมเป็นสักขีพยานในวันสำคัญของเรา"
    ],
    imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2070",
    quote: "ความรักไม่ใช่การมองหน้ากัน แต่คือการมองไปในทิศทางเดียวกัน",
  },
  gallery: {
    images: [
      "https://scontent.fbkk29-6.fna.fbcdn.net/v/t39.30808-6/482122223_9337923396286897_2056056097598472216_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFwVcJJ_dhtW-ADt8m2hqkC2HKWbT7NGzzYcpZtPs0bPImPnD66jElV83qeYdCniKJqZ_WngAfcoCTWVOeAfgcY&_nc_ohc=BfPN028HpnAQ7kNvwEhAQo8&_nc_oc=AdpORysmup1bHugrdeHWClaAVPNuXy1NdeeY83c-tnn4h0HIIVIeon6zb8sa9Y_uYYM&_nc_zt=23&_nc_ht=scontent.fbkk29-6.fna&_nc_gid=QuPSSgDPdKzo9sJ16gWyow&_nc_ss=7a3a8&oh=00_Af2_B_0iG8qYP2-_0cq9wf0FYJaeBWZNv6_itE39OQ6VAw&oe=69D528BB",
      "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1519225495810-751783d9cf07?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=2070",
    ],
  },
  details: {
    date: "Saturday, 14 February 2026",
    time: "18:00 onwards",
    venue: "The Grand Ballroom",
    address: "Mandarin Oriental, Bangkok",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3875.76681467499!2d100.5124673153526!3d13.7226839903664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e298c474000001%3A0x7d3a0e8f0f0f0f0f!2sMandarin%20Oriental%2C%20Bangkok!5e0!3m2!1sen!2sth!4v1620000000000!5m2!1sen!2sth",
    dressStyle: "Black Tie / Formal",
    dressTheme: "Cream & Gold",
  },
};
