import React, { use, useContext } from 'react'
import { Link } from 'react-router-dom'
import { Building2, Users, Wifi, Coffee, Car, Shield, MapPin, Star, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button'
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { AppContext } from '../context/AppContext';

const featuredSpaces = [
    {
        id: "1",
        name: "Creative Studio Hub",
        rating: 5,
        capacity: "Up to 12 people",
        price: "From 1,500/day",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600"
    },
    {
        id: "2",
        name: "Creative Studio Hub",
        rating: 5,
        capacity: "Up to 12 people",
        price: "From 1,500/day",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600"
    },
    {
        id: "3",
        name: "Creative Studio Hub",
        rating: 5,
        capacity: "Up to 12 people",
        price: "From 1,500/day",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600"
    },
    {
        id: "4",
        name: "Creative Studio Hub",
        rating: 5,
        capacity: "Up to 12 people",
        price: "From 1,500/day",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600"
    },
    {
        id: "5",
        name: "Creative Studio Hub",
        rating: 5,
        capacity: "Up to 12 people",
        price: "From 1,500/day",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600"
    },

];



function Home() {

    const { userData } = useContext(AppContext);

    return (
        <main>
            {/* Hero section */}
            <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-secondary/10">
                <div className='max-w-7xl mx-auto text-center'>
                    <h1 className='text-4xl md:text-6xl mb-6 text-primary'>
                        Find Your Perfect Virtual Office Space
                    </h1>
                    <p className='text-xl text-muted-foreground mb-8 max-w-3xl mx-auto'>
                        Discover premium co-working spaces, meeting rooms, and private offices tailored to
                        your business needs. Book instantly and work anywhere.
                    </p>
                    <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                        <Link to="/office-space">
                            <Button size="lg" className="w-full sm:w-auto">
                                Browse Office Spaces
                            </Button>
                        </Link>
                        <Link to="/contact">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                Schedule a Tour
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured space */}

            <section className='py-16 px-6'>
                <div className='max-w-7xl mx-auto'>
                    <div className='text-center mb-12'>
                        <h2 className='text-3xl font-bold text-foreground mb-4'>
                            Featured Spaces
                        </h2>
                        <p className='text-muted-foreground max-w-2xl mx-auto'>
                            Discover our most popular office spaces and meeting rooms,
                            handpicked for their quality and convenience.
                        </p>
                    </div>

                    <div className='grid grid-cols-1 md-grid-cols-2 lg:grid-cols-3 gap-8'>
                        {featuredSpaces.map((space) => (
                            <Card key={space.id} className='hover:shadow-lg transition-shadow overflow-hidden'>
                                <div className='aspect-video bg-muted overflow-hidden'>
                                    <ImageWithFallback
                                        src={space.image}
                                        alt={space.name}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <CardContent className='p-6'>
                                    <div className='flex justify-between items-start mb-2'>
                                        <h3 className='font-semibold text-foreground'>{space.name}</h3>
                                        <div className='flex items-center'>
                                            <Star className='w-4 h-4 text-yellow-500 mr-1' />
                                            <span className='text-sm'>{space.rating}</span>
                                        </div>
                                    </div>
                                    <div className='flex items-center text-muted-foreground mb-3'>
                                        <MapPin className='w-4 h-4 mr-1' />
                                        <span className='text-sm'>{space.location}</span>
                                    </div>
                                    <div className='flex items-center text-muted-foreground mb-4'>
                                        <Users className="w-4 h-4 mr-1" />
                                        <span className="text-sm">{space.capacity}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="font-semibold text-primary">{space.price}</span>
                                        <Button size="sm">Book Now</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                    </div>

                </div>
            </section>
        </main >
    )
}

export default Home
