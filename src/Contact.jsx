import Navbar from "./components/Navbar";

export default function Contact() {

  return (

    <><div className="Contact">
      <Navbar />

      <div
        className="ContactUsImage relative w-full h-[250px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('https://magicbolt.in/wp-content/uploads/2019/09/pic_paralax_2.jpg')" }}
      >
        <div className="relative z-10 text-center px-4 flex flex-col items-center">
          <h1 className="text-[38px] font-semibold text-white">Contact Us</h1>
          <div className="text-white flex items-center gap-3.5">
            <a href="/">Home</a>
            <p className="h-1.5 w-1.5 rounded-full bg-[#ED693C]"></p>
            <p>Contact Us</p>
          </div>
        </div>
      </div>

      <div className="TextContainer flex flex-col items-center text-center mt-10 mb-10 gap-5">
        <p className="text-[15px] text-[#3B3663] font-bold ">BUSINESS</p>
        <p className="text-[24px] text-[#3B3663] font-semibold">Find the Perfect Solution for Your Business</p>
        <p className="text-[18px] ">We’re here to help you automate, optimize, and grow your Google Business Profile with ease.</p>
      </div>

      <div className="ImageContainer flex justify-center mb-10">
        <img src="https://magicbolt.in/wp-content/uploads/2019/09/contacts_01.jpg" alt="" />
      </div>

      <div className="ContactUsData relative w-[30%] left-[12%] flex flex-col gap-8">

        <div className="ContactUsText flex flex-col gap-5">
          <p className="text-[14px] font-bold text-[#3B3663]">GET IN TOUCH</p>
          <p className="text-[24px] text-[#3B3663] font-semibold">Contact Us</p>
          <p className="text-[18px] ">I have worls-class, flexible support via live chat, email and hone. I guarantee that you’ll be able to have any issue resolved within 24 hours.</p>
        </div>

        <div className="ContactUsPhone flex flex-col gap-1">
          <p className="text-[16px] text-[#3B3663] font-semibold">Phone:</p>
          <p className="text-[16px] font-semibold">+91 6263 206 697</p>
        </div>

        <div className="ContactUsEmail flex flex-col gap-1">
          <p className="text-[16px] text-[#3B3663] font-semibold">Send Email:</p>
          <p className="text-[16px] font-semibold">magicboltai@gmail.com</p>
        </div>

        <div className="ContactUsAdress flex flex-col gap-1">
          <p className="text-[16px] text-[#3B3663] font-semibold">Address:</p>
          <div className="w-[60%] text-[16px] font-semibold">
            Zone-I, Maharana Pratap Nagar,
            Bhopal, Madhya Pradesh 462012
          </div>
        </div>

      </div>


      <div className="w-full mt-14 h-[550px] ">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14664.547912228054!2d77.432727!3d23.238102!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c426f577f20a7%3A0x429209a09ead1ef0!2sZone-I%2C%20Maharana%20Pratap%20Nagar%2C%20Bhopal%2C%20Madhya%20Pradesh%2C%20India!5e0!3m2!1sen!2sus!4v1764592252960!5m2!1sen!2sus"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>


    </div>

      <span className='ScrollButton h-11 w-11 fixed bottom-10 right-10 bg-white text-[#ED693C] flex justify-center items-center
       rounded-lg cursor-pointer hover:bg-[#ED693C] hover:text-white border transition-colors duration-300'>
        <a href="#top">top</a>
      </span>


      <footer className='w-full h-16 bg-[#1354BC] text-white flex justify-center items-center'>
        © 2021 — Ewebot by GT3Themes. All Rights Reserved.
      </footer>

    </>

  );
}
