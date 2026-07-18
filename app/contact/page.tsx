import { SiteHeader, SiteFooter, L } from "../SiteChrome";

export default function ContactPage() {
  return <main>
    <SiteHeader active="CONTACT US" />
    <section className="subpage-hero contact-page-hero">
      <small>RBT / CONTACT</small>
      <h1><L en="Let’s Build a Reliable Connection." zh="期待与您建立可靠连接。" /></h1>
      <p><L en="Tell us about the products, quantities or solutions you need." zh="请告诉我们您需要的产品、数量或方案。" /></p>
    </section>
    <section className="standalone-contact">
      <div className="contact-form-wrap">
        <div className="contact-form-title">
          <small>RBT / RUIBOTONG</small>
          <h2><L en="Contact Us" zh="联系我们" /></h2>
          <p><L en="We will respond as soon as possible." zh="我们会尽快与您联系。" /></p>
        </div>
        <form className="contact-form" action="mailto:rbtradio@outlook.com" method="post" encType="text/plain">
          <label><span><L en="Company Name" zh="公司名称" /></span><input name="company" /></label>
          <label><span>* <L en="Email" zh="邮箱" /></span><input type="email" name="email" required /></label>
          <label><span>* <L en="Phone" zh="电话" /></span><input type="tel" name="phone" required /></label>
          <label><span><L en="Website" zh="网站" /></span><input type="url" name="website" /></label>
          <label className="message-field"><span>* <L en="Message" zh="留言内容" /></span><textarea name="message" rows={6} required /></label>
          <button><L en="SEND INQUIRY ↗" zh="发送咨询 ↗" /></button>
        </form>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
