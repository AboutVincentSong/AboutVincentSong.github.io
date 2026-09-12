"use client";

import { useState } from "react";
import DevImage from "./DevImg";
import Image from "next/image";
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Landmark, MailIcon, PhoneCall, GraduationCap, MapPin, Briefcase, ChevronRightCircle, } from 'lucide-react';

const infoData = [
    {
        icon: <Landmark size={20} />,
        text: 'United States Citizen',
    },
    {
        icon: <PhoneCall size={20} />,
        text: '+1 (571) 296-4933',
    },
    {
        icon: <MailIcon size={20} />,
        text: 'vincentkaizsong@gmail.com',
    },
    {
        icon: <MapPin size={20} />,
        text: 'Washington, DC Metro Area',
    },
    {
        icon: <GraduationCap size={20} />,
        text: 'Master of Computer Science',
    },
    {
        icon: <Briefcase size={20} />,
        text: 'Software Engineer, Nodal Exchange',
    },
]

const qualificationData = [
    {
        title: 'education',
        data: [
            {
                university: 'University of Virginia',
                qualifictaion: 'Master of Computer Science (M.C.S.)',
                years: 'August 2025 - May 2026',
                image: '/about/uva.jpg',
                imageAlt: 'University of Virginia logo',
                initials: 'UVA',
            },
            {
                university: 'University of Virginia',
                qualifictaion: 'Bachelor of Science (B.S.) Computer Science',
                years: 'August 2021 - May 2025',
                image: '/about/uva.jpg',
                imageAlt: 'University of Virginia logo',
                initials: 'UVA',
            },
            {
                university: 'West Springfield High School',
                qualifictaion: 'Advanced Studies Diploma',
                years: 'August 2017 - June 2021',
                image: '/about/westspringfield.jpg',
                imageAlt: 'West Springfield High School logo',
                initials: 'WS',
            },
        ]
    },
    {
        title: 'experience',
        data: [
            {
                company: 'Nodal Exchange',
                role: 'Software Engineer',
                years: 'May 2026 - Present',
                image: '/about/nodalexchange.jpg',
                imageAlt: 'Nodal Exchange logo',
                initials: 'NE',
            },
            {
                company: 'The MITRE Corporation',
                role: 'Software Engineer Grad Intern',
                years: 'May 2025 - May 2026',
                image: '/about/mitre.jpg',
                imageAlt: 'MITRE logo',
                initials: 'M',
            },
            {
                company: 'ST Engineering iDirect',
                role: 'Software Engineering Intern',
                years: 'May 2024 - August 2024',
                image: '/about/stengineeringidirect.jpg',
                imageAlt: 'ST Engineering iDirect logo',
                initials: 'ST',
            },
            {
                company: 'UVA Engineering',
                role: 'Computer Systems/Organization 1 Teaching Assistant',
                years: 'January 2023 - May 2024',
                image: '/about/uvaengineering.jpg',
                imageAlt: 'University of Virginia Engineering logo',
                initials: 'UVA',
            },
            {
                company: 'Vali Cyber',
                role: 'Engineer Intern',
                years: 'June 2023 - July 2023',
                image: '/about/valicyber.jpg',
                imageAlt: 'Vali Cyber logo',
                initials: 'VC',
            },
            {
                company: 'TRTCLE',
                role: 'Website Coordinator Intern',
                years: 'August 2022 - December 2022',
                image: '/about/trtcle.png',
                imageAlt: 'TRTCLE logo',
                initials: 'TR',
            },
        ]
    }
];

const skillData = [
    {
        title: 'skills',
        data: [
            {
                name: 'Languages',
                icons: [
                { src: '/icons/Python.png', label: 'Python' },
                { src: '/icons/Java.png', label: 'Java' },
                { src: '/icons/C.png', label: 'C' },
                { src: '/icons/cpp.png', label: 'C++' }, 
                { src: '/icons/Csharp.png', label: 'C#' }, 
                { src: '/icons/javascript.png', label: 'JavaScript' },
                { src: '/icons/typescript.png', label: 'TypeScript' },  
                { src: '/icons/html.png', label: 'HTML' },  
                { src: '/icons/css.png', label: 'CSS' }, 
                { src: '/icons/bash.png', label: 'Bash' },   
                ],
            },
            {
                name: 'Frameworks & Libraries',
                icons: [
                { src: '/icons/react.png', label: 'React' },
                { src: '/icons/angular.png', label: 'Angular' },
                { src: '/icons/nodejs.png', label: 'Node.js' },
                { src: '/icons/django.png', label: 'Django' },
                { src: '/icons/dotnet.png', label: 'ASP.NET Core' },
                { src: '/icons/springboot.png', label: 'Spring Boot' },
                { src: '/icons/graphql.png', label: 'GraphQL' },
                { src: '/icons/sklearn.png', label: 'Scikit-learn' },
                { src: '/icons/tensorflow.png', label: 'TensorFlow' },
                { src: '/icons/pytorch.png', label: 'PyTorch' },
                { src: '/icons/pandas.png', label: 'Pandas' },
                { src: '/icons/opencv.png', label: 'OpenCV' },
                { src: '/icons/vite.png', label: 'Vite' },
                ],
            },
            {
                name: 'Tools & Platforms',
                icons: [
                { src: '/icons/git.png', label: 'Git' },
                { src: '/icons/vscode.png', label: 'VS Code' },
                { src: '/icons/linux.png', label: 'Linux' },
                { src: '/icons/docker.png', label: 'Docker' },
                { src: '/icons/kubernetes.png', label: 'Kubernetes' },    
                { src: '/icons/aws.png', label: 'AWS' },
                { src: '/icons/azure.png', label: 'Azure' },
                { src: '/icons/postgres.png', label: 'PostgreSQL' },
                { src: '/icons/mongo.png', label: 'MongoDB' },
                { src: '/icons/mssql.png', label: 'MSSQL' },
                { src: '/icons/neo4j.png', label: 'Neo4j' },
                { src: '/icons/postman.png', label: 'Postman' },
                { src: '/icons/heroku.png', label: 'Heroku' },
                { src: '/icons/apache.png', label: 'Apache' },
                ]
            },
        ],
    },
    {
        title: 'certs',
        data: [
            {
                imgPath: '/about/AWS-DA.png',
                url: 'https://www.credly.com/badges/905fc137-9633-4164-872b-ee55f8c61d29/public_url',
            },
            {
                imgPath: '/about/AWS-CCP.png',
                url: 'https://www.credly.com/badges/449a81b6-2891-433d-a9e9-caa7a0d11f47/public_url',
            },
            {
                imgPath: '/about/AZ-900.png',
                url: 'https://www.credly.com/badges/20d279df-9a1a-4b55-9374-4bce492815d1',
            },
        ],
    }
];

const About = () => {
    const getData = (arr, title) => {
        return arr.find((item)=> item.title === title);
    };

    const timelineSections = [
        {
            title: getData(qualificationData, 'experience').title,
            icon: <Briefcase size={22} />,
            items: getData(qualificationData, 'experience').data.map((item) => ({
                heading: item.role,
                subheading: item.company,
                years: item.years,
                image: item.image,
                imageAlt: item.imageAlt,
                initials: item.initials,
            })),
        },
        {
            title: getData(qualificationData, 'education').title,
            icon: <GraduationCap size={22} />,
            items: getData(qualificationData, 'education').data.map((item) => ({
                heading: item.qualifictaion,
                subheading: item.university,
                years: item.years,
                image: item.image,
                imageAlt: item.imageAlt,
                initials: item.initials,
            })),
        },
    ];

    const timelineItems = timelineSections.flatMap((section) =>
        section.items.map((item, index) => ({
            ...item,
            type: section.title,
            icon: section.icon,
            key: `${section.title}-${index}`,
            isFirstInSection: index === 0,
        }))
    );
    const [activeTimelineKey, setActiveTimelineKey] = useState(timelineItems[0].key);
    const activeTimelineItem = timelineItems.find((item) => item.key === activeTimelineKey) || timelineItems[0];

    return (
        <section id='about' className=' py-10'>
            <div className="container mx-auto">
                <div className="mx-auto mb-10 max-w-[760px] text-center">
                    <h2 className="section-title mb-4 text-center mx-auto">
                    <ChevronRightCircle /> About Me
                    </h2>
                </div>
                <div className="flex flex-col">
                    <div className="flex-1">
                        <Tabs defaultValue='personal'>
                            <TabsList className='w-full grid xl:grid-cols-3 xl:max-w-[720px] md:max-w-[520px] sm:max-w-[420px] border md:grid-cols-3 mx-auto bg-secondary/70'>
                                <TabsTrigger value='personal'>Profile</TabsTrigger>
                                <TabsTrigger value='qualifications'>Qualifications</TabsTrigger>
                                <TabsTrigger value='skills'>Skills</TabsTrigger>
                            </TabsList>
                            <div className='text-lg mt-12 xl:mt-8 xl:max-w-[720px] mx-auto '>
                                <TabsContent value='personal'>
                                    <div className='grid xl:grid-cols-2 gap-4 xl:gap-5 mb-8'>
                                        {infoData.map((item, index)=> {
                                            return <div className='flex items-center gap-x-4 rounded-lg border border-border/70 bg-background/80 p-4 shadow-sm' key={index}>
                                                    <div className="text-primary">{item.icon}</div>
                                                    <div className="text-base font-medium">{item.text}</div>
                                                </div>
                                        })}
                                    </div>
                                    <div className="rounded-lg border border-primary/20 bg-primary/5 p-5 text-center">
                                        <div className="text-sm font-semibold uppercase tracking-wide text-primary">Languages</div>
                                        <div className="mt-2 text-base text-muted-foreground">
                                            English, Korean, Spanish, and Tagalog
                                        </div>
                                    </div>
                                </TabsContent>
                                <TabsContent value='qualifications'>
                                    <div className="grid gap-1 md:grid-cols-[280px_1fr]">
                                        <div className="timeline-scroll max-h-[540px] overflow-y-auto pr-3">
                                            <div className="space-y-7">
                                                {timelineSections.map((section) => (
                                                    <div key={section.title}>
                                                        <div className="mb-4 flex items-center gap-x-3 border-border/70 pb-3">
                                                            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary shadow-sm">
                                                                {section.icon}
                                                            </div>
                                                            <h4 className="text-[20px] font-semibold capitalize text-primary">
                                                                {section.title}
                                                            </h4>
                                                        </div>
                                                        <div className="relative space-y-4">
                                                            {section.items.map((item, index) => {
                                                                const itemKey = `${section.title}-${index}`;
                                                                const isActive = activeTimelineKey === itemKey;

                                                                return (
                                                        <button
                                                            key={itemKey}
                                                            type="button"
                                                            onClick={() => setActiveTimelineKey(itemKey)}
                                                            onMouseEnter={() => setActiveTimelineKey(itemKey)}
                                                            className={`relative z-10 flex w-full items-center gap-x-3 rounded-lg text-left shadow-sm outline-none transition-all duration-300 hover:border-primary/40 hover:shadow-md focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 ${isActive ? 'border-primary/45 bg-primary/10' : 'border-border/70 bg-background/85'}`}>
                                                            <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/25 bg-background shadow-sm">
                                                                <span className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                                                    {item.initials}
                                                                </span>
                                                                <img
                                                                    src={item.image}
                                                                    alt={item.imageAlt}
                                                                    className="relative z-[1] max-h-full max-w-full rounded-full object-contain"
                                                                    loading="lazy"
                                                                />
                                                            </span>
                                                            <span className="min-w-0">
                                                                <span className="block truncate text-sm font-semibold leading-snug">
                                                                    {item.subheading}
                                                                </span>
                                                                <span className="mt-1 block truncate text-xs font-medium text-muted-foreground">
                                                                    {item.years}
                                                                </span>
                                                            </span>
                                                        </button>
                                                                )
                                                            })}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="rounded-lg border border-primary/20 bg-background/95 p-5 shadow-sm">
                                            <div className="relative mb-5 flex h-36 items-center justify-center overflow-hidden rounded-md border border-border/70 bg-secondary/60 p-5">
                                                <div className="absolute flex h-20 w-20 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-lg font-bold text-primary">
                                                    {activeTimelineItem.initials}
                                                </div>
                                                <img
                                                    src={activeTimelineItem.image}
                                                    alt={activeTimelineItem.imageAlt}
                                                    className="relative z-[1] max-h-full max-w-full object-contain"
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="mb-3 flex items-center gap-x-2 text-sm font-semibold capitalize text-primary">
                                                {activeTimelineItem.icon}
                                                {activeTimelineItem.type}
                                            </div>
                                            <h4 className="text-2xl font-semibold leading-tight">
                                                {activeTimelineItem.heading}
                                            </h4>
                                            <div className="mt-3 text-lg leading-snug text-muted-foreground">
                                                {activeTimelineItem.subheading}
                                            </div>
                                            <div className="mt-5 w-fit rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                                                {activeTimelineItem.years}
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>
                                <TabsContent value='skills'>
                                    <div className="text-center">
                                        <div className="mb-4">
                                            <h4 className="text-xl font-semibold mb-2">Skills</h4>
                                            <div className="border-b border-border mb-4"></div>
                                            <div className="flex flex-col items-center gap-6">
                                                {getData(skillData, 'skills').data.map((item, index) => (
                                                    <div key={index} className="flex flex-col items-center gap-4 rounded-lg border border-border/70 bg-background/80 p-5 shadow-sm">
                                                        <div className="font-semibold text-lg">{item.name}</div>
                                                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 justify-items-center">
                                                        {item.icons.map((iconObj, i) => (
                                                            <div key={i} className="flex flex-col items-center w-24 gap-1">
                                                            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center shadow-sm">
                                                                <Image
                                                                src={iconObj.src}
                                                                alt={iconObj.label}
                                                                width={40}
                                                                height={40}
                                                                className="h-10 w-10 object-contain"
                                                                priority
                                                                />
                                                            </div>
                                                            <div className="text-sm font-medium text-center">{iconObj.label}</div>
                                                            </div>
                                                        ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-semibold mb-2">Certifications</h4>
                                            <div className="border-b border-border mb-4"></div>
                                            <div className="flex gap-x-8 justify-center">
                                                {getData(skillData, 'certs').data.map((item, index)=> {
                                                    const { imgPath, url } = item;
                                                    return (
                                                      <div key={index}>
                                                        {url ? (
                                                          <a href={url} target='_blank' rel='noopener noreferrer'>
                                                            <Image src={imgPath} width={100} height={100} alt='' priority />
                                                          </a>
                                                        ) : (
                                                          <Image src={imgPath} width={100} height={100} alt='' priority />
                                                        )}
                                                      </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>
                            </div>
                        </Tabs>
                    </div>
                </div>
            </div>
        </section>
  )
}

export default About
