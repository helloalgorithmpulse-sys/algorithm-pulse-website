const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));


/* ==============================
   HOME
============================== */

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});


/* ==============================
   SANIA AI
============================== */

function saniaReply(message) {

    const text = message.toLowerCase().trim();

    const isHindi =
        /[\u0900-\u097F]/.test(message);

    const isHinglish =
        text.includes("hai") ||
        text.includes("kya") ||
        text.includes("kaise") ||
        text.includes("kaun") ||
        text.includes("batao") ||
        text.includes("aap") ||
        text.includes("ap") ||
        text.includes("mujhe") ||
        text.includes("chahiye") ||
        text.includes("kr") ||
        text.includes("kar") ||
        text.includes("ke") ||
        text.includes("mein") ||
        text.includes("me");


    /* ==============================
       DESIGNER
       Only when specifically asked
    ============================== */

    if (
        text.includes("who designed") ||
        text.includes("who design") ||
        text.includes("who created this website") ||
        text.includes("who made this website") ||
        text.includes("who built this website") ||
        text.includes("website designed by") ||
        text.includes("website kisne") ||
        text.includes("website किसने") ||
        text.includes("किसने बनाई") ||
        text.includes("किसने बनाया") ||
        text.includes("डिजाइन किसने") ||
        text.includes("बनाने वाला कौन") ||
        text.includes("बनाया किसने")
    ) {

        if (isHindi || isHinglish) {

            return "इस वेबसाइट को Aaditya Tiwari ने Algorithm Pulse के लिए design किया है।";

        }

        return "This website was designed by Aaditya Tiwari for Algorithm Pulse.";
    }


    /* ==============================
       FOUNDER / CEO
    ============================== */

    if (
        text.includes("founder") ||
        text.includes("ceo") ||
        text.includes("owner") ||
        text.includes("who started") ||
        text.includes("founder kaun") ||
        text.includes("ceo kaun") ||
        text.includes("founder कौन") ||
        text.includes("संस्थापक") ||
        text.includes("सीईओ")
    ) {

        if (isHindi) {

            return "Algorithm Pulse के Founder & CEO Aaditya Tiwari हैं।";

        }

        if (isHinglish) {

            return "Algorithm Pulse ke Founder & CEO Aaditya Tiwari hain.";

        }

        return "The Founder & CEO of Algorithm Pulse is Aaditya Tiwari.";
    }


    /* ==============================
       ABOUT
    ============================== */

    if (
        text === "about" ||
        text.includes("about algorithm pulse") ||
        text.includes("what is algorithm pulse") ||
        text.includes("algorithm pulse kya hai") ||
        text.includes("algorithm pulse ke bare") ||
        text.includes("एल्गोरिदम पल्स क्या है") ||
        text.includes("कंपनी के बारे")
    ) {

        if (isHindi) {

            return "Algorithm Pulse एक digital-focused company है, जो Digital Media, Social Media, Branding, Technology, Content Creation, Web Development, AI Solutions और Digital Growth के क्षेत्र में काम करती है।";

        }

        if (isHinglish) {

            return "Algorithm Pulse ek digital-focused company hai jo Digital Media, Social Media, Branding, Technology, Content Creation, Web Development, AI Solutions aur Digital Growth ke areas mein kaam karti hai.";

        }

        return "Algorithm Pulse is a digital-focused company working across Digital Media, Social Media, Branding, Technology, Content Creation, Web Development, AI Solutions and Digital Growth.";
    }


    /* ==============================
       SERVICES
    ============================== */

    if (
        text === "services" ||
        text.includes("your services") ||
        text.includes("what services") ||
        text.includes("services kya") ||
        text.includes("aap kya services") ||
        text.includes("आपकी सर्विस") ||
        text.includes("आप क्या सेवाएं")
    ) {

        if (isHindi) {

            return "Algorithm Pulse की 8 मुख्य services हैं: Digital Media, Social Media, Branding, Technology, Content Creation, Web Development, AI Solutions और Digital Growth।";

        }

        if (isHinglish) {

            return "Algorithm Pulse ki 8 main services hain: Digital Media, Social Media, Branding, Technology, Content Creation, Web Development, AI Solutions aur Digital Growth.";

        }

        return "Algorithm Pulse offers eight core services: Digital Media, Social Media, Branding, Technology, Content Creation, Web Development, AI Solutions and Digital Growth.";
    }


    /* ==============================
       DIGITAL MEDIA
    ============================== */

    if (
        text.includes("digital media") ||
        text.includes("digital media service")
    ) {

        if (isHindi) {

            return "Digital Media service में modern digital content, media planning, audience engagement और digital platforms के लिए media solutions शामिल हैं।";

        }

        if (isHinglish) {

            return "Digital Media service mein modern digital content, media planning, audience engagement aur digital platforms ke liye media solutions shamil hain.";

        }

        return "Our Digital Media service focuses on modern digital content, media planning, audience engagement and digital media solutions.";
    }


    /* ==============================
       SOCIAL MEDIA
    ============================== */

    if (
        text.includes("social media") ||
        text.includes("social media service")
    ) {

        if (isHindi) {

            return "Social Media service brands को अपनी online presence मजबूत करने, content manage करने और audience के साथ बेहतर connection बनाने में मदद करती है।";

        }

        if (isHinglish) {

            return "Social Media service brands ko online presence strong karne, content manage karne aur audience ke saath better connection banane mein help karti hai.";

        }

        return "Our Social Media service helps brands build a strong online presence, manage content and connect with their audience.";
    }


    /* ==============================
       BRANDING
    ============================== */

    if (
        text.includes("branding") ||
        text.includes("brand service")
    ) {

        if (isHindi) {

            return "Branding service में professional brand identity, visual direction, positioning और consistent digital presentation पर काम किया जाता है।";

        }

        if (isHinglish) {

            return "Branding service mein professional brand identity, visual direction, positioning aur consistent digital presentation par kaam kiya jata hai.";

        }

        return "Our Branding service focuses on professional brand identity, visual direction, positioning and consistent digital presentation.";
    }


    /* ==============================
       TECHNOLOGY
    ============================== */

    if (
        text.includes("technology") ||
        text.includes("technology service")
    ) {

        if (isHindi) {

            return "Technology service में modern businesses के लिए technology-driven digital solutions और innovative digital projects पर काम किया जाता है।";

        }

        if (isHinglish) {

            return "Technology service mein modern businesses ke liye technology-driven digital solutions aur innovative digital projects par kaam kiya jata hai.";

        }

        return "Our Technology service focuses on technology-driven digital solutions and innovative projects for modern businesses.";
    }


    /* ==============================
       CONTENT CREATION
    ============================== */

    if (
        text.includes("content creation") ||
        text.includes("content service") ||
        text === "content"
    ) {

        if (isHindi) {

            return "Content Creation service में websites, social media, digital platforms और brands के लिए creative और engaging content तैयार किया जाता है।";

        }

        if (isHinglish) {

            return "Content Creation service mein websites, social media, digital platforms aur brands ke liye creative aur engaging content prepare kiya jata hai.";

        }

        return "Our Content Creation service develops creative and engaging content for websites, social media, digital platforms and brands.";
    }


    /* ==============================
       WEB DEVELOPMENT
    ============================== */

    if (
        text.includes("web development") ||
        text.includes("website development") ||
        text.includes("website service")
    ) {

        if (isHindi) {

            return "Web Development service में modern, responsive और professional websites तथा digital experiences बनाए जाते हैं।";

        }

        if (isHinglish) {

            return "Web Development service mein modern, responsive aur professional websites aur digital experiences banaye jate hain.";

        }

        return "Our Web Development service focuses on modern, responsive and professional websites and digital experiences.";
    }


    /* ==============================
       AI
    ============================== */

    if (
        text === "ai" ||
        text.includes("ai solutions") ||
        text.includes("ai service") ||
        text.includes("artificial intelligence")
    ) {

        if (isHindi) {

            return "AI Solutions service में AI-powered assistants, intelligent digital tools और modern business experiences के लिए AI solutions पर काम किया जाता है।";

        }

        if (isHinglish) {

            return "AI Solutions service mein AI-powered assistants, intelligent digital tools aur modern business experiences ke liye AI solutions par kaam kiya jata hai.";

        }

        return "Our AI Solutions service focuses on AI-powered assistants, intelligent digital tools and modern AI experiences for businesses.";
    }


    /* ==============================
       DIGITAL GROWTH
    ============================== */

    if (
        text.includes("digital growth") ||
        text.includes("growth service") ||
        text.includes("business grow")
    ) {

        if (isHindi) {

            return "Digital Growth service का उद्देश्य brand की online presence, audience engagement, visibility और long-term digital growth को बेहतर बनाना है।";

        }

        if (isHinglish) {

            return "Digital Growth service ka focus brand ki online presence, audience engagement, visibility aur long-term digital growth ko improve karna hai.";

        }

        return "Our Digital Growth service focuses on online presence, audience engagement, visibility and long-term digital growth.";
    }


    /* ==============================
       CONTACT
    ============================== */

    if (
        text.includes("contact") ||
        text.includes("email") ||
        text.includes("enquiry") ||
        text.includes("inquiry") ||
        text.includes("contact kaise") ||
        text.includes("संपर्क") ||
        text.includes("ईमेल")
    ) {

        if (isHindi) {

            return "Business enquiry के लिए आप Algorithm Pulse से helloalgorithmpulse@gmail.com पर contact कर सकते हैं।";

        }

        if (isHinglish) {

            return "Business enquiry ke liye aap Algorithm Pulse ko helloalgorithmpulse@gmail.com par contact kar sakte hain.";

        }

        return "For business enquiries, you can contact Algorithm Pulse at helloalgorithmpulse@gmail.com.";
    }


    /* ==============================
       PRICE
    ============================== */

    if (
        text.includes("price") ||
        text.includes("pricing") ||
        text.includes("cost") ||
        text.includes("kitna charge") ||
        text.includes("कितना खर्च") ||
        text.includes("कीमत")
    ) {

        if (isHindi) {

            return "Project की pricing उसकी requirements और selected service पर depend करती है। सही quotation के लिए Algorithm Pulse से contact करें।";

        }

        if (isHinglish) {

            return "Project ki pricing requirements aur selected service par depend karti hai. Exact quotation ke liye Algorithm Pulse se contact karein.";

        }

        return "Project pricing depends on the requirements and selected service. Please contact Algorithm Pulse for a suitable quotation.";
    }


    /* ==============================
       WHO ARE YOU
    ============================== */

    if (
        text.includes("who are you") ||
        text.includes("what are you") ||
        text.includes("aap kaun") ||
        text.includes("tum kaun") ||
        text.includes("आप कौन")
    ) {

        if (isHindi) {

            return "मैं Sania हूँ, Algorithm Pulse की AI Assistant. मैं visitors को company, services और business enquiries के बारे में जानकारी देने के लिए यहाँ हूँ।";

        }

        if (isHinglish) {

            return "Main Sania hoon, Algorithm Pulse ki AI Assistant. Main visitors ko company, services aur business enquiries ke baare mein information dene ke liye yahan hoon.";

        }

        return "I’m Sania, the AI Assistant of Algorithm Pulse. I help visitors with information about our company, services and business enquiries.";
    }


    /* ==============================
       GREETING
    ============================== */

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey") ||
        text.includes("namaste") ||
        text.includes("नमस्ते") ||
        text.includes("राधे") ||
        text.includes("radhe")
    ) {

        if (isHindi) {

            return "राधे राधे 🙏 मैं Sania हूँ, Algorithm Pulse की AI Assistant. बताइए, मैं आपकी किस तरह सहायता कर सकती हूँ?";

        }

        if (isHinglish) {

            return "Radhe Radhe 🙏 Main Sania hoon, Algorithm Pulse ki AI Assistant. Bataiye, main aapki kis tarah help kar sakti hoon?";

        }

        return "Radhe Radhe 🙏 I’m Sania, the AI Assistant of Algorithm Pulse. How can I help you today?";
    }


    /* ==============================
       THANK YOU
    ============================== */

    if (
        text.includes("thank") ||
        text.includes("thanks") ||
        text.includes("धन्यवाद")
    ) {

        if (isHindi) {

            return "आपका स्वागत है 🙏 अगर Algorithm Pulse के बारे में कोई और जानकारी चाहिए तो बेझिझक पूछिए।";

        }

        if (isHinglish) {

            return "Aapka swagat hai 🙏 Agar Algorithm Pulse ke baare mein koi aur information chahiye toh bejhijhak poochiye.";

        }

        return "You're welcome! Feel free to ask if you need any more information about Algorithm Pulse.";
    }


    /* ==============================
       DEFAULT
    ============================== */

    if (isHindi) {

        return "मैं Algorithm Pulse, हमारी services, Founder & CEO, website और business enquiries के बारे में जानकारी दे सकती हूँ। आप अपना सवाल पूछ सकते हैं।";

    }

    if (isHinglish) {

        return "Main Algorithm Pulse, hamari services, Founder & CEO, website aur business enquiries ke baare mein information de sakti hoon. Aap apna sawaal pooch sakte hain.";

    }

    return "I can help you with information about Algorithm Pulse, our services, Founder & CEO, website and business enquiries. Please ask your question.";

}


/* ==============================
   CHAT API
============================== */

app.post("/chat", (req, res) => {

    const message = req.body.message || "";

    const reply = saniaReply(message);

    res.json({
        reply: reply
    });

});


/* ==============================
   SERVER
============================== */

const PORT = 3000;

app.listen(PORT, () => {

    console.log(
        `Sania server running on http://localhost:${PORT}`
    );

});