import { useState } from 'react'
import './App.css'

function App() {

  const iphonePrice = 999.00
  const watchPrice = 399.00
  const iMac = 1199.00

  const subtotal = (iphonePrice + watchPrice + iMac)
  const tax = subtotal / 4

  return (
    <>
      <section>
        <div className="title">
          <div className="title1"> <h1>Checkout</h1> <h1 className="title2"> 3 ITEMS  </h1> </div>
        </div>
        <section className="shop">
          <div className="leftside">
            <div className="products">
              <div className="iphone">
                <img className="images" src="/Gold@2x.png" />
                <div className="iphoneInfo">
                  <div className="infoEstructure">
                    <h2>iPhone 12 Pro</h2>
                    <h2>$999.00</h2>
                  </div>
                  <div className="stockInfo">
                    <p>Golden</p>
                    <div className="stockEstructure">
                      <p>x1</p>
                      <button className="buttonsClose">
                        <img src="/close-icon.svg" alt="Close" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="applewatch">
                <img className="images" src="/Apple-watchx2.png" />
                <div className="watchInfo">
                  <div className="infoEstructure">
                    <h2>Apple Watch</h2>
                    <h2>$399.00</h2>
                  </div>
                  <div className="stockInfo">
                    <p>Blue</p>
                    <div className="stockEstructure">
                      <p>x1</p>
                      <button className="buttonsClose">
                        <img src="/close-icon.svg" alt="Close" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mac">
                <img className="images" src="/iMac@2x.png" />
                <div className="macInfo">
                  <div className="infoEstructure">
                    <h2>iMac</h2>
                    <h2>$1199.00</h2>
                  </div>
                  <div className="stockInfo">
                    <p>Green</p>
                    <div className="stockEstructure">
                      <p>x1</p>
                      <button className="buttonsClose">
                        <img src="/close-icon.svg" alt="Close" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <hr className="bar"></hr>
            <div className="sum">
              <div className="coupon">
                <input className="code" type="number" placeholder='Enter coupon code'></input>
                <button className="button2">Apply Coupon</button>
              </div>
              <div className="counts">
                <div className="subTotal">
                  <p>Sub Total</p>
                  <p>${subtotal}.00</p>
                </div>
                <div className="tax">
                  <p>Tax</p>
                  <p>${tax}</p>
                </div>
                <div className="total">
                  <h2>Total</h2>
                  <h2>{subtotal + tax}</h2>
                </div>
              </div>
            </div>
          </div>
          <div className="rightside">
            <div className="information">
              <div className="contact">
                <h2>Contact Information</h2>
              </div>
              <div>
                <p>Firts & last name</p>
                <input className='name' type="text" placeholder='Enter firts & last name'></input>
                <div>
                  <p>Email Addres</p>
                  <input className='name' type="email" placeholder='Enter email addres'></input>
                </div>
                <div className="extraInfo">
                  <div className="country">
                    <p>Country</p>
                    <select className='name2'>
                      <option>Finland</option>
                      <option>Spain</option>
                      <option>England</option>
                    </select>
                  </div>
                  <div className="postal">
                    <p>Postal code</p>
                    <input className='name2' type='number' placeholder='00270'></input>
                  </div>
                </div>
                <button className='button3'>Continue</button>
              </div>
            </div>
          </div>
        </section>
      </section>
    </>
  )
}

export default App
