const SUPABASE_URL = "https://syzuxqhtjsuzibdwxggj.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_17xjjyrzI_NYDPIQ2jb1mA_jhsrLu3G";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const { error } = await supabase
      .from("contact_messages")
      .insert([
        {
          name,
          email,
          message
        }
      ]);

    if (error) {
      alert("Error sending message.");
      console.error(error);
    } else {
      alert("Message sent successfully!");
      form.reset();
    }
  });
}