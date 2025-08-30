import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
    { name: 'Office Space', path: '/office-space' },
    { name: 'CoMeeting', path: '/comeeting' },
    { name: 'Virtual Space', path: '/virtual-space' },
    { name: 'Meeting Room', path: '/meeting-room' },
    { name: 'Event Space', path: '/event-space' },
    { name: 'Private Office', path: '/private-office' },
];

export default function SecondaryNav() {
    const location = useLocation();

    return (
        <nav className="bg-secondary border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
                <div className="flex space-x-8 overflow-x-auto ">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`py-4 px-2 whitespace-nowrap border-b-2 transition-colors ${location.pathname === item.path
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                                }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}