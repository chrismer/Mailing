import React from 'react';
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Row,
  Column,
  Img,
  Text,
  Button,
  Link,
  Preview,
} from '@react-email/components';

export interface CambioSimSeguridadProps {
  numeroTelefono?: string;
}

export default function CambioSimSeguridad({
  numeroTelefono = 'xxxxxxxxxx',
}: CambioSimSeguridadProps) {
  return (
    <Html>
      <Head>
        <style>{`
          @media only screen and (max-width: 599px) {
            .hero-container {
              height: 135px !important;
              padding: 43.2px 19.2px !important;
            }
            .hero-text-container {
              width: 201px !important;
              height: 48px !important;
            }
            .hero-text {
              font-size: 19.2px !important;
              line-height: 24px !important;
            }
            .alert-container {
              width: 328px !important;
              height: 80px !important;
              padding: 16px !important;
            }
            .alert-text {
              font-size: 16px !important;
              line-height: 24px !important;
            }
            .content-title {
              font-size: 16px !important;
              line-height: 24px !important;
            }
            .content-text {
              font-size: 14px !important;
              line-height: 22px !important;
            }
          }
        `}</style>
      </Head>
      <Preview>Detectamos un cambio de SIM en tu número</Preview>
      <Body style={{ margin: 0, padding: 0, backgroundColor: '#ffffff' }}>
        <Container style={{ maxWidth: '600px', width: '100%', margin: '0 auto' }}>
          
          {/* Sección 1: Header */}
          <Section style={{ backgroundColor: '#121212', padding: '0' }}>
            {/* Spacer */}
            <Row>
              <Column>
                <Img
                  src="https://imagen.personalflow.com.ar/teco-martech/journey/promo-retencion/spacer600.png"
                  width="100%"
                  style={{
                    display: 'block',
                    padding: 0,
                    outline: 'none',
                    border: 'none',
                  }}
                />
              </Column>
            </Row>
            
            {/* Logo Personal - Usando estructura original */}
            <Row>
              <Column style={{ padding: '0' }}>
                <table width="100%" cellPadding="0" cellSpacing="0" style={{ borderCollapse: 'collapse' }}>
                  <tr>
                    <td width="20%" style={{ padding: '0 10px' }}></td>
                    <td width="60%" style={{ textAlign: 'center', height: '56px' }}>
                      <Img
                        src="https://imagen.personalflow.com.ar/teco-martech/journey/ticket-retencion/logo-personal.png"
                        alt="Personal"
                        width="120"
                        style={{
                          display: 'block',
                          margin: '0 auto',
                          maxWidth: '120px',
                          height: 'auto',
                          outline: 'none',
                          border: 'none',
                        }}
                      />
                    </td>
                    <td width="20%" style={{ padding: '0 10px' }}></td>
                  </tr>
                </table>
              </Column>
            </Row>
          </Section>
          
          {/* Subheader - Telefonía móvil */}
          <Section style={{ backgroundColor: '#222222', padding: '20px' }}>
            <Row>
              <Column style={{ textAlign: 'center' }}>
                <table cellPadding="0" cellSpacing="0" style={{ margin: '0 auto' }}>
                  <tr>
                    <td style={{ paddingRight: '8px' }}>
                      <Img
                        src="https://image.info.personalflow.com.ar/lib/fe2d11747364047b711075/m/1/1387c7ea-baa5-49cb-9e57-ee706de3dd9c.png"
                        alt="Telefonía móvil"
                        width="14"
                        style={{ display: 'block' }}
                      />
                    </td>
                    <td>
                      <Text style={{
                        color: '#FFFFFF',
                        fontFamily: 'Roboto, Arial, sans-serif',
                        fontSize: '14px',
                        fontWeight: '400',
                        lineHeight: '20px',
                        margin: 0,
                      }}>
                        Línea Personal
                      </Text>
                    </td>
                  </tr>
                </table>
              </Column>
            </Row>
          </Section>

          {/* Sección 2: Hero Banner */}
          <Section style={{ width: '600px' }}>
            <table 
              width="100%" 
              max-width="600px"
              cellPadding="0" 
              cellSpacing="0" 
              style={{ 
                // borderCollapse: 'collapse',
                // maxWidth: '600px',
                // width: '100%'
              }}
            >
              <tr>
                <td 
                  className="hero-container"
                  style={{
                    backgroundImage: 'url(https://image.info.personalflow.com.ar/lib/fe2d11747364047b711075/m/1/7a565915-d8b9-4b51-a958-feb60deddba0.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    height: '224px',
                    textAlign: 'center',
                    verticalAlign: 'middle',
                    width: '600px',
                    // padding: '72px 32px',
                  }}
                >
                  <div 
                    className="hero-text-container"
                    style={{
                      width: '335px',
                      height: '80px',
                      // margin: '0 auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text 
                      className="hero-text"
                      style={{
                        color: '#ffffff',
                        fontFamily: 'Roboto, Arial, sans-serif',
                        fontSize: '32px',
                        fontWeight: '400',
                        lineHeight: '40px',
                        margin: '0',
                        // textAlign: 'center',
                        wordWrap: 'break-word',
                      }}
                    >
                      Detectamos un cambio de SIM en tu número
                    </Text>
                  </div>
                </td>
              </tr>
            </table>
          </Section>

          {/* Sección 3: Bloque de Alerta */}
          <Section style={{ backgroundColor: '#ffffff', padding: '32px 16px 0' }}>
            <div 
              className="alert-container"
              style={{
                width: '536px',
                height: '108px',
                maxWidth: '100%',
                margin: '0 auto',
                backgroundColor: '#E8F8FF',
                border: '1px solid #94DEFF',
                borderRadius: '16px',
                padding: '24px 32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
              }}
            >
              <Text 
                className="alert-text"
                style={{
                  color: '#0076C7',
                  fontFamily: 'Roboto, Arial, sans-serif',
                  fontSize: '22px',
                  fontWeight: '500',
                  lineHeight: '30px',
                  margin: '0',
                  textAlign: 'center',
                  wordWrap: 'break-word',
                }}
              >
                Recibimos una solicitud para activar una nueva SIM en tu número: {numeroTelefono}.
              </Text>
            </div>
          </Section>

          {/* Sección 4: Párrafos de Información */}
          <Section style={{ backgroundColor: '#ffffff', padding: '32px 16px' }}>
            <Text 
              className="content-title"
              style={{
                color: '#303033',
                fontFamily: 'Roboto, Arial, sans-serif',
                fontSize: '18px',
                fontWeight: '500',
                lineHeight: '26px',
                margin: '0 0 20px 0',
                textAlign: 'center',
                wordWrap: 'break-word',
              }}
            >
              Si realizaste esta solicitud, no es necesario que hagas nada.
            </Text>
            
            <Text 
              className="content-text"
              style={{
                color: '#303033',
                fontFamily: 'Roboto, Arial, sans-serif',
                fontSize: '16px',
                fontWeight: '400',
                lineHeight: '24px',
                margin: '0',
                textAlign: 'center',
                wordWrap: 'break-word',
              }}
            >
              Pero si no fuiste vos, te pedimos que nos contactes lo antes posible por WhatsApp para proteger tu línea.
            </Text>
          </Section>

          {/* Sección 5: Botón CTA */}
          <Section style={{ backgroundColor: '#ffffff', padding: '0 16px 32px', textAlign: 'center' }}>
            <table cellPadding="0" cellSpacing="0" style={{ margin: '0 auto', borderCollapse: 'collapse' }}>
              <tr>
                <td style={{
                  backgroundColor: '#0076C7',
                  borderRadius: '4px',
                  padding: '12px 24px',
                  textAlign: 'center',
                }}>
                  <Link
                    href="#"
                    style={{
                      color: '#ffffff',
                      fontFamily: 'Roboto, Arial, sans-serif',
                      fontSize: '16px',
                      fontWeight: '400',
                      lineHeight: '24px',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      wordWrap: 'break-word',
                    }}
                  >
                    <Img
                      src="https://image.info.personalflow.com.ar/lib/fe2d11747364047b711075/m/1/6aee264a-e520-45fc-8710-bc7aedc64953.png"
                      alt="WhatsApp"
                      width="24"
                      height="24"
                      style={{ 
                        display: 'inline-block', 
                        marginRight: '8px',
                        verticalAlign: 'middle',
                      }}
                    />
                    <span style={{ verticalAlign: 'middle' }}>Contactar por WhatsApp</span>
                  </Link>
                </td>
              </tr>
            </table>
          </Section>

          {/* Sección 6: Footer - Redes Sociales */}
          <Section style={{ backgroundColor: '#121212', padding: '16px 0' }}>
            <Row>
              <Column style={{ textAlign: 'center' }}>
                <table cellPadding="0" cellSpacing="0" style={{ margin: '0 auto', borderSpacing: '0' }}>
                  <tr>
                    {/* Facebook */}
                    <td style={{ padding: '0 8px' }}>
                      <Link href="#" style={{ display: 'inline-block', textDecoration: 'none' }}>
                        <Img
                          src="https://image.info.personalflow.com.ar/lib/fe2d11747364047b711075/m/1/f9ed58b4-bb03-4643-90b8-7bdb3e09e468.png"
                          alt="Facebook"
                          width="40"
                          height="40"
                          style={{ display: 'block' }}
                        />
                      </Link>
                    </td>
                    {/* X (Twitter) */}
                    <td style={{ padding: '0 8px' }}>
                      <Link href="#" style={{ display: 'inline-block', textDecoration: 'none' }}>
                        <Img
                          src="https://image.info.personalflow.com.ar/lib/fe2d11747364047b711075/m/1/90739562-528f-46a0-bb76-7879825b37c1.png"
                          alt="X"
                          width="40"
                          height="40"
                          style={{ display: 'block' }}
                        />
                      </Link>
                    </td>
                    {/* YouTube */}
                    <td style={{ padding: '0 8px' }}>
                      <Link href="#" style={{ display: 'inline-block', textDecoration: 'none' }}>
                        <Img
                          src="https://image.info.personalflow.com.ar/lib/fe2d11747364047b711075/m/1/3a929eb9-62ad-4732-adf8-8f3b4e2118a7.png"
                          alt="YouTube"
                          width="40"
                          height="40"
                          style={{ display: 'block' }}
                        />
                      </Link>
                    </td>
                  </tr>
                </table>
              </Column>
            </Row>
            
            {/* Texto del footer */}
            <Row>
              <Column style={{ textAlign: 'center', paddingTop: '16px' }}>
                <Text style={{
                  color: '#ffffff',
                  fontFamily: 'Roboto, Arial, sans-serif',
                  fontSize: '14px',
                  fontWeight: '400',
                  lineHeight: '22px',
                  margin: '0',
                  textAlign: 'center',
                }}>
                  Si tenés alguna duda,<br />
                  podés encontrarnos en nuestras redes
                </Text>
              </Column>
            </Row>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}

// Exportar también como default para React Email
export const PreviewProps: CambioSimSeguridadProps = {
  numeroTelefono: '11 1234-5678',
};
