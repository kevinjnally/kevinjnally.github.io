/* =========================================================
   KEVIN J NALLY — PHOTOGRAPHY CATALOG
   To add a new photo: drop the file into /images/ and append
   one object entry below. Contact sheets, frame numbers,
   category counts, and the lightbox update automatically.
   ========================================================= */

window.PHOTO_CATEGORIES = {
    trips: {
        slug: 'trips',
        title: 'Trips',
        href: 'photo-trips.html',
        cover: 'images/aksuu.jpg',
        description: 'Travel contact sheets grouped by destination across Central Asia, Japan, Italy, France, and New England.'
    },
    mountaineering: {
        slug: 'mountaineering',
        title: 'Mountaineering',
        href: 'photo-mountaineering.html',
        cover: 'images/santisunrise.jpg',
        description: 'High country, alpine ridgelines, backcountry camps, and coastal trails from the Sierras to Kyrgyzstan.'
    },
    street: {
        slug: 'street',
        title: 'Street',
        href: 'photo-street.html',
        cover: 'images/kyotoumbrella.jpg',
        description: 'Everyday light, transit, and quiet urban corners photographed on digital and 35mm film.'
    },
    architecture: {
        slug: 'architecture',
        title: 'Architecture',
        href: 'photo-architecture.html',
        cover: 'images/pantheon.jpg',
        description: 'Masonry domes, stairwells, historic churches, and timber structures studied through the lens.'
    }
};

window.TRIP_GROUPS = [
    {
        id: 'ak-suu',
        title: 'Ak Suu Traverse, Kyrgyzstan',
        meta: 'July 2026 · Tian Shan Mountains · 7-Day Backpacking Route',
        note: 'High alpine valleys, glaciated passes, and seven days moving through eastern Kyrgyzstan.'
    },
    {
        id: 'japan',
        title: 'Japan — Tokyo, Kyoto & Osaka',
        meta: 'September 2025 · 35mm & Digital',
        note: 'Rain-soaked bridges, late-night streets, kei trucks, and quiet river edges across three cities.'
    },
    {
        id: 'italy',
        title: 'Italy — Rome, Capri & Sorrento',
        meta: 'September 2023 · Study Abroad',
        note: 'Classical geometry, coastal limestone, harbor docks, and afternoon light from Rome down the Amalfi coast.'
    },
    {
        id: 'paris-ne',
        title: 'Paris & Northeast',
        meta: 'Selected Frames · Europe & New England',
        note: 'Ironwork, spiral staircases, autumn foliage, and working coastal buildings.'
    }
];

window.PHOTOS = [
    /* --- TRIPS: AK SUU TRAVERSE --- */
    {
        src: 'images/aksuu.jpg',
        title: 'Ak Suu Traverse',
        location: 'Tian Shan, Kyrgyzstan',
        date: 'Jul 2026',
        camera: null,
        categories: ['trips', 'mountaineering'],
        trip: 'ak-suu',
        featured: true,
        alt: 'Backpacking along the Ak Suu Traverse in the Tian Shan Mountains, Kyrgyzstan'
    },

    /* --- TRIPS: JAPAN --- */
    {
        src: 'images/kyotoumbrella.jpg',
        title: 'Kyoto Bridge',
        location: 'Kyoto, Japan',
        date: 'Sep 2025',
        camera: 'Olympus OM-4',
        categories: ['trips', 'street'],
        trip: 'japan',
        featured: true,
        alt: 'Pedestrian crossing a Kyoto bridge with an umbrella on 35mm film'
    },
    {
        src: 'images/japantruck.jpg',
        title: 'Mini Truck',
        location: 'Japan',
        date: 'Sep 2025',
        camera: 'Olympus OM-4',
        categories: ['trips', 'street'],
        trip: 'japan',
        featured: true,
        alt: 'Japanese kei mini truck photographed on 35mm film'
    },
    {
        src: 'images/japantaxi.jpg',
        title: 'Taxi',
        location: 'Kyoto, Japan',
        date: 'Sep 2025',
        camera: 'Fujifilm X-T30',
        categories: ['trips', 'street'],
        trip: 'japan',
        alt: 'Taxi parked on a Kyoto street'
    },
    {
        src: 'images/osakastreet.jpg',
        title: 'Osaka Street',
        location: 'Osaka, Japan',
        date: 'Sep 2025',
        camera: null,
        categories: ['trips', 'street'],
        trip: 'japan',
        alt: 'Street scene in Osaka, Japan'
    },
    {
        src: 'images/japanriver.jpg',
        title: 'River Edge',
        location: 'Japan',
        date: 'Sep 2025',
        camera: null,
        categories: ['trips', 'street'],
        trip: 'japan',
        alt: 'Quiet river running through a Japanese city'
    },
    {
        src: 'images/japancar.jpg',
        title: 'Side Street Sedan',
        location: 'Japan',
        date: 'Sep 2025',
        camera: null,
        categories: ['trips', 'street'],
        trip: 'japan',
        alt: 'Parked car along a narrow Japanese side street'
    },

    /* --- TRIPS: ITALY --- */
    {
        src: 'images/pantheon.jpg',
        title: 'Pantheon',
        location: 'Rome, Italy',
        date: 'Sep 2023',
        camera: 'Fujifilm X-T30',
        categories: ['trips', 'architecture'],
        trip: 'italy',
        featured: true,
        alt: 'Interior oculus and coffered dome of the Pantheon in Rome'
    },
    {
        src: 'images/sorrentodock.jpg',
        title: 'Sorrento',
        location: 'Sorrento, Italy',
        date: 'Sep 2023',
        camera: 'Fujifilm X-T30',
        categories: ['trips', 'street'],
        trip: 'italy',
        alt: 'Docks along the shoreline in Sorrento, Italy'
    },
    {
        src: 'images/capri.jpg',
        title: 'Capri',
        location: 'Capri, Italy',
        date: 'Sep 2023',
        camera: 'Fujifilm X-T30',
        categories: ['trips'],
        trip: 'italy',
        alt: 'Coastal cliffs and sea view on Capri, Italy'
    },
    {
        src: 'images/capriboat.jpg',
        title: 'Capri Harbor',
        location: 'Capri, Italy',
        date: 'Sep 2023',
        camera: null,
        categories: ['trips'],
        trip: 'italy',
        alt: 'Boat off the coastline of Capri, Italy'
    },
    {
        src: 'images/italychurch.jpg',
        title: 'Rome Church',
        location: 'Rome, Italy',
        date: 'Sep 2023',
        camera: 'Fujifilm X-T30',
        categories: ['trips', 'architecture'],
        trip: 'italy',
        alt: 'Historic church interior in Rome, Italy'
    },
    {
        src: 'images/vatican.jpg',
        title: "St. Peter's Square",
        location: 'Vatican City',
        date: 'Sep 2023',
        camera: null,
        categories: ['trips', 'architecture'],
        trip: 'italy',
        alt: "View over St. Peter's Square from above"
    },
    {
        src: 'images/lighthouse.jpg',
        title: 'Capri Lighthouse',
        location: 'Capri, Italy',
        date: 'Sep 2023',
        camera: 'Fujifilm X-T30',
        categories: ['trips', 'architecture'],
        trip: 'italy',
        alt: 'Lighthouse overlooking the sea in Capri, Italy'
    },

    /* --- TRIPS: PARIS & NORTHEAST --- */
    {
        src: 'images/parislamp.jpg',
        title: 'Lookout',
        location: 'Paris, France',
        date: '',
        camera: 'Fujifilm X-T30',
        categories: ['trips', 'street'],
        trip: 'paris-ne',
        alt: 'Street lamppost overlooking Paris'
    },
    {
        src: 'images/parisstair.jpg',
        title: 'Paris Stairwell',
        location: 'Paris, France',
        date: '',
        camera: null,
        categories: ['trips', 'architecture'],
        trip: 'paris-ne',
        alt: 'Architectural stairwell in Paris, France'
    },
    {
        src: 'images/capecodtree.jpg',
        title: 'Autumn Tree',
        location: 'Cape Cod, MA',
        date: '',
        camera: 'Fujifilm X-T30',
        categories: ['trips'],
        trip: 'paris-ne',
        alt: 'Autumn tree in Cape Cod, Massachusetts'
    },
    {
        src: 'images/capecodyard.jpg',
        title: 'Yard Study',
        location: 'Cape Cod, MA',
        date: '',
        camera: null,
        categories: ['trips', 'architecture'],
        trip: 'paris-ne',
        alt: 'Coastal yard in Cape Cod, Massachusetts'
    },
    {
        src: 'images/maineshack.jpg',
        title: 'Coastal Shack',
        location: 'Maine',
        date: '',
        camera: null,
        categories: ['trips', 'architecture'],
        trip: 'paris-ne',
        alt: 'Weathered timber shack along the Maine coast'
    },

    /* --- MOUNTAINEERING & HIGH COUNTRY --- */
    {
        src: 'images/santisunrise.jpg',
        title: 'Mountaineer',
        location: 'Mt. Whitney, CA',
        date: 'Jun 2024',
        camera: 'Fujifilm X-T30',
        categories: ['mountaineering'],
        featured: true,
        alt: 'Sunrise ascent on Mount Whitney, California'
    },
    {
        src: 'images/whitneyrock.jpg',
        title: 'Pink Sunrise',
        location: 'Mt. Whitney, CA',
        date: 'Jun 2024',
        camera: 'Fujifilm X-T30',
        categories: ['mountaineering'],
        alt: 'Alpenglow on granite rock faces along Mt. Whitney'
    },
    {
        src: 'images/whitney24.jpg',
        title: 'Whitney Summit Morning',
        location: 'Mt. Whitney, CA · 14,505 ft',
        date: 'Jun 2024',
        camera: null,
        categories: ['mountaineering'],
        alt: 'Summit day sunrise on Mount Whitney at 14,505 feet'
    },
    {
        src: 'images/olympicocean.jpg',
        title: 'Pacific',
        location: 'Olympic National Park, WA',
        date: '',
        camera: 'Olympus OM-4',
        categories: ['mountaineering'],
        featured: true,
        alt: 'Pacific coastline at Olympic National Park photographed on 35mm film'
    },
    {
        src: 'images/olympicbeach.jpg',
        title: 'Olympic Shoreline',
        location: 'Olympic National Park, WA',
        date: '',
        camera: null,
        categories: ['mountaineering'],
        alt: 'Rugged shoreline at Olympic National Park'
    },
    {
        src: 'images/adksummit.JPG',
        title: 'Adirondacks Summit',
        location: 'Adirondacks, NY',
        date: '',
        camera: null,
        categories: ['mountaineering'],
        alt: 'View from a summit in the Adirondack Mountains'
    },
    {
        src: 'images/mainetrail.jpg',
        title: 'Maine Trail',
        location: 'Maine',
        date: '',
        camera: null,
        categories: ['mountaineering'],
        alt: 'Forested hiking trail in Maine'
    },
    {
        src: 'images/pinchotcamp.jpg',
        title: 'Camp',
        location: 'Pinchot State Forest, PA',
        date: '',
        camera: 'Fujifilm X-T30',
        categories: ['mountaineering'],
        alt: 'Backcountry campsite in Pinchot State Forest'
    },
    {
        src: 'images/pinchotsunrise.jpg',
        title: 'Pinchot Sunrise',
        location: 'Pinchot State Forest, PA',
        date: '',
        camera: null,
        categories: ['mountaineering'],
        alt: 'Early morning sunrise in Pinchot State Forest'
    },
    {
        src: 'images/utahportrait.jpg',
        title: 'Dunes',
        location: 'Utah',
        date: '',
        camera: 'Fujifilm X-T30',
        categories: ['mountaineering'],
        alt: 'Portrait standing among desert sand dunes in Utah'
    },
    {
        src: 'images/utahrock.jpg',
        title: 'Desert Sandstone',
        location: 'Utah',
        date: '',
        camera: null,
        categories: ['mountaineering'],
        alt: 'Sandstone rock formations in Utah'
    },
    {
        src: 'images/sanddunes.jpg',
        title: 'Sand Dunes',
        location: 'United States',
        date: '',
        camera: null,
        categories: ['mountaineering'],
        alt: 'Ridgeline across wind-carved sand dunes'
    },

    /* --- STREET & ARCHITECTURE ADDITIONS --- */
    {
        src: 'images/sdpose.jpg',
        title: 'La Jolla',
        location: 'San Diego, CA',
        date: 'May 2026',
        camera: 'Fujifilm X-T30',
        categories: ['street'],
        alt: 'Portrait at La Jolla Shores, San Diego'
    },
    {
        src: 'images/sdgarage.jpg',
        title: 'Concrete Structure',
        location: 'San Diego, CA',
        date: '',
        camera: null,
        categories: ['architecture'],
        alt: 'Structural geometry inside a concrete parking garage'
    },
    {
        src: 'images/shenandoah.jpg',
        title: 'Barn',
        location: 'Shenandoah, VA',
        date: '',
        camera: 'Fujifilm X-T30',
        categories: ['architecture'],
        alt: 'Timber barn set against the landscape in Shenandoah'
    }
];
