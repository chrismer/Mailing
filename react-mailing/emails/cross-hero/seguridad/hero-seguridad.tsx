import React from 'react';
import {
  Html,
  Head,
  Body,
  Section,
  Text,
  Preview,
} from '@react-email/components';

export interface HeroSeguridadProps {
  texto?: string;
}

export default function HeroSeguridad({
  texto = 'Detectamos un cambio de SIM en tu número',
}: HeroSeguridadProps) {
  return (
    <Html>
      <Head>
        <style>{`
          /* Estilos específicos para hero-seguridad - prefijo para evitar conflictos */
          .hero-seguridad-container {
            width: 600px;
            height: 224px;
            background-image: url('https://image.info.personalflow.com.ar/lib/fe2d11747364047b711075/m/1/7a565915-d8b9-4b51-a958-feb60deddba0.png');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            margin: 0 auto;
          }
          
          .hero-seguridad-text {
            color: #ffffff;
            font-family: Roboto, Arial, sans-serif;
            font-size: 32px;
            font-weight: 400;
            line-height: 40px;
            word-wrap: break-word;
            text-align: left;
            margin: 0;
            width: 335px;
            height: 80px;
          }

          /* Responsive para mobile */
          @media only screen and (max-width: 599px) {
            .hero-seguridad-container {
              width: 100%;
              max-width: 360px;
              height: 135px;
              padding: 43.2px 19.2px;
            }
            .hero-seguridad-text {
              font-size: 19.2px;
              line-height: 24px;
              width: 201px;
              height: 48px;
            }
          }

          /* Dark mode support */
          @media (prefers-color-scheme: dark) {
            .hero-seguridad-text {
              color: #ffffff;
            }
          }
        `}</style>
      </Head>
      <Preview>{texto}</Preview>
      <Body style={{ margin: 0, padding: 0, backgroundColor: '#ffffff' }}>
        {/* Hero Banner de Seguridad - Componente Modular */}
        <Section style={{ padding: '0', margin: '0' }}>
          <table 
            width="600" 
            cellPadding="0" 
            cellSpacing="0" 
            style={{ 
              borderCollapse: 'collapse',
              width: '600px',
              margin: '0 auto'
            }}
          >
            <tr>
              <td 
                className="hero-seguridad-container"
                style={{
                  backgroundImage: 'url(https://image.info.personalflow.com.ar/lib/fe2d11747364047b711075/m/1/7a565915-d8b9-4b51-a958-feb60deddba0.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  height: '224px',
                  width: '600px',
                  padding: '0 0 0 32px ',
                //   verticalAlign: 'middle'
                }}
              >
                <Text 
                  className="hero-seguridad-text"
                  style={{
                    color: '#ffffff',
                    fontFamily: 'Roboto, Arial, sans-serif',
                    fontSize: '32px',
                    fontWeight: '400',
                    lineHeight: '40px',
                    margin: '0',
                    wordWrap: 'break-word',
                    width: '335px',
                    height: '80px',
                    textAlign: 'left',
                    display: 'block'
                  }}
                >
                  {texto}
                </Text>
              </td>
            </tr>
          </table>
        </Section>
      </Body>
    </Html>
  );
}

// Props para preview en React Email
export const PreviewProps: HeroSeguridadProps = {
  texto: 'Detectamos un cambio de SIM en tu número',
};