import clsx from 'clsx';
import logo from '../assets/stylenest.svg';
import Link from './Link';
import CartButton from './CartButton';
import MobileNavMenu from './MobileNavMenu';

const NavBar = () => {
    const links = [
        {name: 'Shop all', href: '#'},
        {name: 'Latest arrivals', href: '#'},
    ]
    return ( 
    <div className={clsx('z-sticky sticky top-0 mx-auto h-[68px] max-w-[1216px] px-4 py-3 md:px-8 lg:h-auto xl:px-0',
                        'flex items-center justify-between gap-4 lg:gap-20'
    )}>
        <div className='w-[163px]'>
            <img src={logo} alt='StyleNest Logo'/>
            
        </div>
        <nav className={clsx('hidden flex-1 gap-8','lg:flex')}>
            {links.map((link) => (
                <Link key={link.name} to={link.href} disabled={false} >{link.name}</Link>
            ))}
        </nav>
        <div className='flex items-center gap-4'>
            <CartButton />
            <MobileNavMenu links={links}/>
        </div>
    </div> );
}
 
export default NavBar;