import React from 'react'

export default function About() {
  return (
    <div>
      <section className="about">
        <h2>About GlamGlow Beauty</h2>
        <p style={{ marginBottom: '40px', fontSize: '18px', maxWidth: '700px', margin: '0 auto 40px' }}>
          Welcome to GlamGlow Beauty, your destination for premium makeup and cosmetic products that celebrate every skin tone and enhance your natural beauty.
        </p>

        <div style={{
          display: 'flex',
          gap: '40px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          <div style={{
            flex: '1',
            minWidth: '250px',
            padding: '30px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: 'var(--shadow)',
            textAlign: 'left'
          }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px', fontSize: '22px' }}>Our Mission</h3>
            <p style={{ color: 'var(--text-light)', lineHeight: '1.8' }}>
              To empower individuals by providing high-quality, inclusive beauty products that celebrate diversity and help everyone feel confident in their own skin.
            </p>
          </div>

          <div style={{
            flex: '1',
            minWidth: '250px',
            padding: '30px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: 'var(--shadow)',
            textAlign: 'left'
          }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px', fontSize: '22px' }}>Our Values</h3>
            <p style={{ color: 'var(--text-light)', lineHeight: '1.8' }}>
              Quality, inclusivity, and sustainability are at the heart of everything we do. We believe beauty is for everyone, and our products reflect that commitment.
            </p>
          </div>

          <div style={{
            flex: '1',
            minWidth: '250px',
            padding: '30px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: 'var(--shadow)',
            textAlign: 'left'
          }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '15px', fontSize: '22px' }}>Why Choose Us</h3>
            <p style={{ color: 'var(--text-light)', lineHeight: '1.8' }}>
              Premium formulations, cruelty-free practices, and customer-first service make GlamGlow the trusted choice for beauty enthusiasts worldwide.
            </p>
          </div>
        </div>

        <div style={{
          marginTop: '60px',
          padding: '40px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: 'var(--shadow)',
          maxWidth: '800px',
          margin: '60px auto 0'
        }}>
          <h3 style={{ color: 'var(--primary-color)', marginBottom: '20px', fontSize: '24px' }}>Our Story</h3>
          <p style={{ color: 'var(--text-light)', lineHeight: '1.8', marginBottom: '15px' }}>
            Founded in 2020, GlamGlow Beauty emerged from a simple belief: quality makeup should be accessible to everyone, regardless of skin tone or budget. What started as a passion project in a small studio has grown into a thriving brand trusted by thousands of customers.
          </p>
          <p style={{ color: 'var(--text-light)', lineHeight: '1.8' }}>
            Today, we continue to innovate and create products that help our community express themselves, celebrate their uniqueness, and embrace their inner glow.
          </p>
        </div>
      </section>
    </div>
  )
}
