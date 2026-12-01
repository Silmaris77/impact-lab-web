import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';
import { navigation } from '@/lib/content';

export function Footer({ onHomePage = true }: { onHomePage?: boolean }) {
  return <footer className="site-footer"><div className="footer-inner">
    <div className="footer-brand"><Image src={assetPath('/impact-lab-logo-footer.png')} alt="Impact.LAB" width={1707} height={516} sizes="(max-width: 600px) 142px, (max-width: 1150px) 145px, 154px"/></div>
    <nav aria-label="Nawigacja w stopce">
      {navigation.map(item => <a key={item.href} href={onHomePage ? item.href : assetPath(`/${item.href}`)}>{item.label}</a>)}
      <a href={assetPath('/polityka-prywatnosci/')}>Polityka prywatności</a>
    </nav>
    <p className="footer-address">Impact Lab Patrycja Zwierzchowska<br/>ul. Sarmacka 22a/88, 02-972 Warszawa<br/>NIP 7712407782</p>
  </div></footer>;
}
