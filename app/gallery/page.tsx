'use client'

import { useEffect, useState, useCallback } from 'react'
import Navbar from '@/app/components/Navbar'
import Footer from '@/app/components/Footer'
import QuoteModal from '@/app/components/QuoteModal'
import MobileBottomNav from '@/app/components/MobileBottomNav'
import '../styles/Gallery.css'

interface SiteProject {
  name: string
  category: string
  images: string[]
  videos?: string[]
}

export default function Gallery() {
  const [selectedSite, setSelectedSite] = useState<SiteProject | null>(null)
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0)
  const [showModal, setShowModal] = useState(false)
  const [showQuoteModal, setShowQuoteModal] = useState(false)

  useEffect(() => {
    const spinner = document.getElementById('spinner')
    if (spinner) {
      setTimeout(() => {
        spinner.classList.remove('show')
      }, 1000)
    }
  }, [])

  const siteProjects: { [key: string]: SiteProject } = {
    'Shop 1': {
      name: 'Shop 1',
      category: 'commercial',
      images: [
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0381.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0382.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0383.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0384.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0385.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0386.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0387.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0388.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0389.jpg',
        '/assets/images/Highend Interiors/Shop 1/IMG-20260312-WA0390.jpg'
      ]
    },
    'Shop 2': {
      name: 'Shop 2',
      category: 'commercial',
      images: [
        '/assets/images/Highend Interiors/Shop 2/IMG-20260410-WA0052.jpg',
        '/assets/images/Highend Interiors/Shop 2/IMG-20260410-WA0053.jpg',
        '/assets/images/Highend Interiors/Shop 2/IMG-20260410-WA0054.jpg',
        '/assets/images/Highend Interiors/Shop 2/IMG-20260410-WA0055.jpg',
        '/assets/images/Highend Interiors/Shop 2/IMG-20260410-WA0056.jpg',
        '/assets/images/Highend Interiors/Shop 2/IMG-20260410-WA0057.jpg',
        '/assets/images/Highend Interiors/Shop 2/IMG-20260410-WA0058.jpg'
      ]
    },
    'Residential-1': {
      name: 'Residential-1',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0439.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0440.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0441.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0442.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0443.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0444.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0445.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0446.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0447.jpg',
        '/assets/images/Highend Interiors/Residential-1/IMG-20260312-WA0448.jpg'
      ]
    },
    'Residential-2': {
      name: 'Residential-2',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0413.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0414.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0415.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0416.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0417.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0418.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0419.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0420.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0421.jpg',
        '/assets/images/Highend Interiors/Residential-2/IMG-20260312-WA0422.jpg'
      ]
    },
    'Residential-3': {
      name: 'Residential-3',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0011.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0012.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0013.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0014.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0015.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0017.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0018.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0020.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0023.jpg',
        '/assets/images/Highend Interiors/Residential-3/IMG-20260312-WA0024.jpg'
      ]
    },
    'Residential-4': {
      name: 'Residential-4',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0130.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0131.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0132.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0133.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0134.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0135.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0136.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0137.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0138.jpg',
        '/assets/images/Highend Interiors/Residential-4/IMG-20260312-WA0139.jpg'
      ]
    },
    'Residential-5': {
      name: 'Residential-5',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0225.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0226.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0227.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0228.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0229.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0230.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0231.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0232.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0233.jpg',
        '/assets/images/Highend Interiors/Residential-5/IMG-20260312-WA0234.jpg'
      ]
    },
    'Residential-6': {
      name: 'Residential-6',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-6/IMG-20260312-WA0189.jpg',
        '/assets/images/Highend Interiors/Residential-6/IMG-20260312-WA0190.jpg',
        '/assets/images/Highend Interiors/Residential-6/IMG-20260312-WA0191.jpg',
        '/assets/images/Highend Interiors/Residential-6/IMG-20260312-WA0192.jpg',
        '/assets/images/Highend Interiors/Residential-6/IMG-20260312-WA0193.jpg',
        '/assets/images/Highend Interiors/Residential-6/IMG-20260312-WA0194.jpg',
        '/assets/images/Highend Interiors/Residential-6/IMG-20260312-WA0195.jpg',
        '/assets/images/Highend Interiors/Residential-6/IMG-20260312-WA0196.jpg'
      ]
    },
    'Residential-7': {
      name: 'Residential-7',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0404.jpg',
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0405.jpg',
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0406.jpg',
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0407.jpg',
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0408.jpg',
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0409.jpg',
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0410.jpg',
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0411.jpg',
        '/assets/images/Highend Interiors/Residential-7/IMG-20260312-WA0412.jpg'
      ]
    },
    'Residential-8': {
      name: 'Residential-8',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0000.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0001.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0002.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0003.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0004.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0005.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0006.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0007.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0008.jpg',
        '/assets/images/Highend Interiors/Residential-8/IMG-20260410-WA0009.jpg'
      ]
    },
    'Drawings 1': {
      name: 'Drawings 1',
      category: 'drawings',
      images: [
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0009.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0010.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0016.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0019.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0021.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0022.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0025.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0027.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0033.jpg',
        '/assets/images/Highend Interiors/Drawings 1/IMG-20260312-WA0034.jpg'
      ]
    },
    'Drawings 2': {
      name: 'Drawings 2',
      category: 'drawings',
      images: [
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0099.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0100.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0101.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0102.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0103.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0104.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0105.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0106.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0107.jpg',
        '/assets/images/Highend Interiors/Drawings 2/IMG-20260312-WA0108.jpg'
      ]
    },
    'Residential-9': {
      name: 'Residential-9',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0032.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0033.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0034.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0035.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0036.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0037.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0038.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0039.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0040.jpg',
        '/assets/images/Highend Interiors/Residential-9/IMG-20260410-WA0041.jpg'
      ]
    },
    'Residential-10': {
      name: 'Residential-10',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0063.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0065.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0067.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0068.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0069.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0071.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0072.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0074.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0075.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0078.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0081.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0082.jpg',
        '/assets/images/Highend Interiors/Residential-10/IMG-20260410-WA0085.jpg'
      ]
    },
    'Residential-11': {
      name: 'Residential-11',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0145.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0147.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0150.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0151.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0152.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0154.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0157.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0158.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0159.jpg',
        '/assets/images/Highend Interiors/Residential-11/IMG-20260410-WA0160.jpg'
      ]
    },
    'Residential-12': {
      name: 'Residential-12',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0135.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0136.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0137.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0138.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0139.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0140.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0141.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0142.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0143.jpg',
        '/assets/images/Highend Interiors/Residential-12/IMG-20260410-WA0144.jpg'
      ]
    },
    'Residential-13': {
      name: 'Residential-13',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0089.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0099.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0101.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0103.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0115.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0118.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0121.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0123.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0127.jpg',
        '/assets/images/Highend Interiors/Residential-13/IMG-20260410-WA0132.jpg'
      ]
    },
    'Residential-14': {
      name: 'Residential-14',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0007.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0009.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0010.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0011.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0012.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0014.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0015.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0016.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0017.jpg',
        '/assets/images/Highend Interiors/Residential-14/IMG-20260502-WA0018.jpg'
      ]
    },
    'Residential-15': {
      name: 'Residential-15',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0004.jpg',
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0005.jpg',
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0006.jpg',
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0007.jpg',
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0008.jpg',
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0009.jpg',
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0010.jpg',
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0011.jpg',
        '/assets/images/Highend Interiors/Residential-15/IMG-20260513-WA0012.jpg'
      ],
      videos: [
        '/assets/images/Highend Interiors/Residential-15/VID-20260510-WA0004.mp4',
        '/assets/images/Highend Interiors/Residential-15/VID-20260510-WA0005.mp4',
        '/assets/images/Highend Interiors/Residential-15/VID-20260513-WA0013.mp4',
        '/assets/images/Highend Interiors/Residential-15/VID-20260513-WA0014.mp4',
        '/assets/images/Highend Interiors/Residential-15/VID-20260513-WA0015.mp4',
        '/assets/images/Highend Interiors/Residential-15/VID-20260513-WA0016.mp4',
        '/assets/images/Highend Interiors/Residential-15/VID-20260513-WA0017.mp4'
      ]
    },
    'Residential-16': {
      name: 'Residential-16',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.12 PM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.12 PM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.12 PM (3).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.13 PM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.13 PM (3).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.13 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.14 PM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.14 PM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.14 PM (3).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.15 PM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.15 PM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.16 PM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.17 PM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.18 PM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.18 PM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.18 PM (3).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.19 PM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.19 PM (3).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.19 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.20 PM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.20 PM (3).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.21 PM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.21 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-08 at 8.18.22 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.26 AM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.26 AM.jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.27 AM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.27 AM (2).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.27 AM (3).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.27 AM (4).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.27 AM (6).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.27 AM (7).jpeg',
        '/assets/images/Highend Interiors/Residential-16/WhatsApp Image 2026-08-09 at 10.25.27 AM (8).jpeg'
      ]
    },
    'Residential-17': {
      name: 'Residential-17',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 1.05.52 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.02 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.04 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.06 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.07 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.09 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.10 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.12 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.13 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.15 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.17 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.18 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.19 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.21 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.23 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.24 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.26 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.27 PM (1).jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.27 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.28 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.30 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.31 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.32 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.34 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.36 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.38 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.39 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.40 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.41 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.43 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.44 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.46 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.47 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.48 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.50 PM.jpeg',
        '/assets/images/Highend Interiors/Residential-17/WhatsApp Image 2026-08-13 at 12.56.51 PM.jpeg'
      ]
    },
    'Residential-18': {
      name: 'Residential-18',
      category: 'residential',
      images: [
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0030.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0031.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0032.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0033.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0034.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0035.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0036.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0037.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0038.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0039.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0040.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0041.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0042.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0043.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0044.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0045.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0046.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0047.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0048.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0049.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0050.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0051.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0052.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0053.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0054.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0055.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0056.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0057.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0058.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0059.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0060.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0061.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0062.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0063.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0064.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0065.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0066.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0067.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0068.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0069.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0070.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0071.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0072.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0073.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0074.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0075.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0076.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0077.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0078.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0079.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0080.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0081.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0082.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0083.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0084.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0085.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0086.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0087.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0088.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0089.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0090.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0091.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0092.jpg',
        '/assets/images/Highend Interiors/Residential-18/IMG-20260925-WA0094.jpg'
      ],
      videos: [
        '/assets/images/Highend Interiors/Residential-18/VID-20260925-WA0093.mp4'
      ]
    }
  }

  const getAllMedia = (site: SiteProject) => {
    const allMedia = [...site.images]
    if (site.videos) allMedia.push(...site.videos)
    return allMedia
  }

  const isVideo = (url: string) => url.endsWith('.mp4')

  const handleSiteClick = (siteName: string) => {
    setSelectedSite(siteProjects[siteName])
    setCurrentMediaIndex(0)
    setShowModal(true)
  }

  const handleNextImage = () => {
    if (selectedSite) {
      const allMedia = getAllMedia(selectedSite)
      setCurrentMediaIndex((prev) => (prev + 1) % allMedia.length)
    }
  }

  const handlePrevImage = () => {
    if (selectedSite) {
      const allMedia = getAllMedia(selectedSite)
      setCurrentMediaIndex((prev) => (prev - 1 + allMedia.length) % allMedia.length)
    }
  }

  const closeModal = useCallback(() => {
    setShowModal(false)
    setSelectedSite(null)
  }, [])

  useEffect(() => {
    if (!showModal) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
      if (e.key === 'ArrowRight') handleNextImage()
      if (e.key === 'ArrowLeft') handlePrevImage()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [showModal, closeModal, selectedSite, currentMediaIndex])

  const sites = Object.keys(siteProjects)

  return (
    <div className="gallery-page">
      <div id="spinner" className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center" style={{zIndex: 99999}}>
        <div className="spinner-border text-primary" style={{width: '3rem', height: '3rem'}} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
      <Navbar onQuoteClick={() => setShowQuoteModal(true)} />
      <QuoteModal show={showQuoteModal} onClose={() => setShowQuoteModal(false)} />

      <div className="gallery-header">
        <div className="header-content">
          <h1>Our Gallery</h1>
          <p>Explore our stunning collection of interior design projects</p>
        </div>
      </div>

      <section className="gallery-grid-section">
        <div className="container">
          <div className="gallery-grid">
            {sites.map((siteName) => {
              const site = siteProjects[siteName]
              return (
                <div 
                  key={siteName} 
                  className="gallery-card"
                  onClick={() => handleSiteClick(siteName)}
                >
                  <div className="gallery-image-wrapper">
                    <img src={site.images[0]} alt={siteName} className="gallery-image" />
                    <div className="gallery-overlay">
                      <div className="overlay-content">
                        <h3>{siteName}</h3>
                        <p>{site.category.charAt(0).toUpperCase() + site.category.slice(1)}</p>
                        <p className="image-count">{getAllMedia(site).length} Media</p>
                        <button className="view-btn">View All</button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {showModal && selectedSite && (
        <div className="site-modal-backdrop" onClick={closeModal}>
          <div className="site-modal-content" onClick={e => e.stopPropagation()}>

            {/* Floating close button */}
            <button className="modal-close-btn" onClick={closeModal} aria-label="Close">
              <i className="fas fa-times"></i>
            </button>

            {/* Header */}
            <div className="modal-header">
              <h2>{selectedSite.name}</h2>
              <span className="image-counter">{currentMediaIndex + 1} / {getAllMedia(selectedSite).length}</span>
            </div>

            {/* Main image/video with nav */}
            <div className="modal-body">
              <div className="main-image-container">
                {isVideo(getAllMedia(selectedSite)[currentMediaIndex]) ? (
                  <video
                    key={currentMediaIndex}
                    src={getAllMedia(selectedSite)[currentMediaIndex]}
                    className="main-image"
                    autoPlay
                    muted
                  />
                ) : (
                  <img
                    key={currentMediaIndex}
                    src={getAllMedia(selectedSite)[currentMediaIndex]}
                    alt={`${selectedSite.name} - ${currentMediaIndex + 1}`}
                    className="main-image"
                  />
                )}
                <button className="nav-btn prev-btn" onClick={handlePrevImage} aria-label="Previous">
                  <i className="fas fa-chevron-left"></i>
                </button>
                <button className="nav-btn next-btn" onClick={handleNextImage} aria-label="Next">
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>

              {/* Thumbnails */}
              <div className="thumbnail-gallery">
                {getAllMedia(selectedSite).map((media, index) => {
                  const isVid = isVideo(media)
                  return (
                    <div
                      key={index}
                      className={`thumbnail ${index === currentMediaIndex ? 'active' : ''}`}
                      onClick={() => setCurrentMediaIndex(index)}
                    >
                      {isVid ? (
                        <>
                          <div className="video-thumbnail-placeholder">
                            <video src={media} preload="metadata" muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                          </div>
                          <div className="video-badge"><i className="fas fa-play"></i></div>
                        </>
                      ) : (
                        <img src={media} alt={`Thumbnail ${index + 1}`} />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

          </div>
        </div>
      )}

      <Footer />
      <MobileBottomNav onBookClick={() => setShowQuoteModal(true)} />
    </div>
  )
}
