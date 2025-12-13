

import Navbar from './components/Navbar.jsx'
import ToggleButton from './components/ToggleButton.jsx'


function Pricing() {

  return (
    <>
      <div className='PricingPage overflow-x-hidden'>
        <Navbar />

        <div className='ImgContainer1 md:mt-20 mt-20 '>
          <div className='description '>
            <img className='max-h-[315px] w-full' src="https://magicbolt.in/wp-content/uploads/2024/09/bg-gradient-light1.png" alt="" />
            <h1 className='absolute md:top-6/12 top-3/12 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center
       text-[#1354BC] md:text-5xl text-xl font-bold w-full'>Power Up Your Business with the Right Plan</h1>
            <h2 className='absolute md:top-7/12 top-4/12 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center 
       text-[#ED693C] md:text-2xl text-xs font-bold w-full'>From startups to enterprises — flexible pricing that scales with you.</h2>
          </div>

          <div className='flex justify-center mt-10'>
            <ToggleButton />
          </div>

          <div className='section2 flex  flex-col items-center'>

            <div className='Heading2 text-4xl font-semibold flex justify-center mt-14 text-[#1354BC]'>Everything You Get with MagicBolt.AI Platform</div>

            <div className='h-[2.7px] md:w-5xl w-xs flex justify-center items-center mt-5 bg-[#ED693C] '></div>

            <div className='Table m-10'>
              <table className=''>
                <thead>
                  <tr>
                    <th className='w-[400px] p-2 border text-start text-xl border-gray-200'>Feature</th>
                    <th className='w-[250px] p-2 border text-lg  border-gray-200'>FREE Forever</th>
                    <th className='w-[180px] p-2 border text-lg border-gray-200'>MB Bronze</th>
                    <th className='w-[180px] p-2 border text-lg border-gray-200'>MB Silver</th>
                    <th className='w-[180px] p-2 border text-lg border-gray-200'>MB Gold</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className='border border-gray-200 p-2 text-lg'>Google My Business Profile</td>
                    <td className='border border-gray-200 text-center text-lg'>✓</td>
                    <td className='border border-gray-200 text-center text-lg'>✓</td>
                    <td className='border border-gray-200 text-center text-lg'>✓</td>
                    <td className='border border-gray-200 text-center text-lg'>✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Magic QR</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">GMB Audit Report</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Performance</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Website</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Feedback Collection</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">QR Code Download</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Auto Review Reply</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Post Scheduler</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Media Scheduler</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Keyword Ranking</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">5</td>
                    <td className="border border-gray-200 text-center text-lg">10</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">GMB Profile Optimization</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">AI Business Description</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">AI Assistant</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">AI Agent</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Review Invites</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">AI Credits*</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">1000</td>
                    <td className="border border-gray-200 text-center text-lg">2500</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Custom Domains</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-3 text-lg">Bulk Import Post Schedule</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">API Access*</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">✓</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 p-2 text-lg">Team Collaboration</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">-</td>
                    <td className="border border-gray-200 text-center text-lg">5 users</td>
                  </tr>

                </tbody>
              </table>
            </div>

            <div
              className="relative w-full h-[350px] bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: "url('https://magicbolt.in/wp-content/uploads/2024/09/bg-violet-gradient.png')" }}
            >
              <div className="relative z-10 text-center px-4 flex flex-col items-center">

                <h1 className="text-5xl font-bold text-[#1354BC]">
                  Agency White Label Plans
                </h1>

                <h2 className="text-2xl font-semibold mt-6 text-[#ED693C] ">
                  If you are the digital markerting owner or agancy owner  this is for you
                </h2>

                <button className="mt-6 px-10 py-2 rounded-full cursor-pointer bg-white text-[#1354BC] font-semibold hover:bg-[#1354BC] hover:text-white transition text-2xl duration-500 border">
                  $ AGENCY PLAN
                </button>
              </div>

            </div>


          </div>
        </div>

        <span className='ScrollButton h-11 w-11 fixed bottom-10 right-10 bg-white text-[#ED693C] flex justify-center items-center
       rounded-lg cursor-pointer hover:bg-[#ED693C] hover:text-white border transition-colors duration-300'>
          <a href="#top">top</a>
        </span>

        <footer className='w-full h-16 bg-[#1354BC] text-white flex justify-center items-center'>
          © 2021 — Ewebot by GT3Themes. All Rights Reserved.
        </footer>


      </div>

    </>
  )
}

export default Pricing;
