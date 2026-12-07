// Content for /soluciones/[industria]. Previously duplicated verbatim in productos/* and soluciones/*;
// productos/<industria> now redirects here (vercel.json). Slugs are the Spanish ones; /en URLs map them via src/i18n.ts.
import type { IconName } from './site';
import { lookup, type Lang } from '@/i18n';
import { PT } from '@/i18n-pt';

type Head = [title: string, lead: string];
export interface Industry {
    slug: string;
    name: string;
    seo: [title: string, description: string];
    title: string;
    lead: string;
    features: Head;
    featureItems: [IconName, string, string][];
    solutions: Head;
    solutionItems: [IconName, string, string, string[]][];
    /** extra sections between solutions and results: [tag, title, desc, chips?] cards */
    extras: { head: Head; items: [string, string, string, string[]?][] }[];
    benefits: Head;
    benefitItems: string[];
    stats: [string, string][];
    cases: string;
    caseItems: [title: string, desc: string, results: string[], tech?: string[]][];
}

const ES: Industry[] = [
    {
        slug: 'educacion',
        name: 'Educación',
        seo: [
            'Soluciones EdTech y Aulas Virtuales | Devanthos',
            'Desarrollamos plataformas educativas innovadoras. E-learning, gestión académica, aulas virtuales y más para transformar la educación.',
        ],
        title: 'Educación del futuro.',
        lead: 'Transformamos la educación con tecnología. Desde aulas virtuales hasta sistemas de gestión académica, creamos soluciones que mejoran el aprendizaje.',
        features: [
            'Tecnología educativa avanzada.',
            'Nuestras plataformas educativas incluyen las últimas innovaciones tecnológicas para crear experiencias de aprendizaje excepcionales.',
        ],
        featureItems: [
            ['layout', 'Acceso multiplataforma', 'Accedé desde computadoras, tablets y smartphones con la misma experiencia.'],
            ['chart', 'Analytics educativo', 'Métricas detalladas del rendimiento académico y la participación estudiantil.'],
            ['award', 'Gamificación', 'Elementos de juego que aumentan la motivación y la participación.'],
        ],
        solutions: [
            'Soluciones educativas completas.',
            'Desde educación básica hasta corporativa, tenemos la solución para cada nivel educativo.',
        ],
        solutionItems: [
            ['cap', 'Plataformas de e-learning', 'Sistemas completos de aprendizaje en línea.', ['Aulas virtuales interactivas', 'Gestión de cursos y contenido', 'Evaluaciones y exámenes online', 'Seguimiento del progreso']],
            ['users', 'Gestión académica', 'Sistemas integrales para administración educativa.', ['Gestión de estudiantes y profesores', 'Horarios y calendario académico', 'Calificaciones y reportes', 'Comunicación institucional']],
            ['book', 'Bibliotecas digitales', 'Repositorios digitales de recursos educativos.', ['Catálogo digital de recursos', 'Búsqueda avanzada', 'Acceso remoto seguro', 'Gestión de préstamos digitales']],
        ],
        extras: [
            {
                head: ['Para todos los niveles.', 'Adaptamos nuestras soluciones a las necesidades específicas de cada nivel educativo.'],
                items: [
                    ['01', 'Educación básica', 'Soluciones para escuelas primarias y secundarias.', ['Gestión de aulas', 'Comunicación con padres', 'Actividades interactivas']],
                    ['02', 'Educación superior', 'Plataformas para universidades e institutos.', ['Campus virtual', 'Investigación colaborativa', 'Gestión de títulos']],
                    ['03', 'Educación corporativa', 'Capacitación y desarrollo de talento empresarial.', ['Cursos corporativos', 'Certificaciones', 'Onboarding digital']],
                    ['04', 'Educación continua', 'Programas de formación profesional continua.', ['Microlearning', 'Certificaciones profesionales', 'Rutas de aprendizaje']],
                ],
            },
            {
                head: ['Tecnología de vanguardia.', 'Usamos las mejores tecnologías para crear plataformas educativas robustas, escalables y fáciles de usar.'],
                items: [
                    ['IA', 'Inteligencia artificial', 'Personalización del aprendizaje y recomendaciones inteligentes.'],
                    ['VR', 'Realidad virtual', 'Experiencias inmersivas para laboratorios virtuales.'],
                    ['Blockchain', 'Certificaciones digitales', 'Certificados seguros e inmutables.'],
                ],
            },
        ],
        benefits: [
            'Impacto medible en la educación.',
            'Nuestras soluciones demostraron mejoras significativas en el rendimiento académico y la eficiencia institucional.',
        ],
        benefitItems: [
            'Aumento del 65% en la participación estudiantil',
            'Reducción del 40% en costos administrativos',
            'Mejora del 50% en el seguimiento académico',
            'Acceso 24/7 a recursos educativos',
            'Comunicación eficiente entre stakeholders',
            'Reportes automáticos de rendimiento',
        ],
        stats: [['50k+', 'Estudiantes activos'], ['200+', 'Instituciones'], ['98%', 'Satisfacción'], ['24/7', 'Disponibilidad']],
        cases: 'Cómo transformamos la experiencia educativa en distintas instituciones.',
        caseItems: [
            ['Universidad Digital del Norte', 'Transformación digital completa de campus universitario.', ['15.000 estudiantes en plataforma virtual', '80% de reducción en procesos manuales', '95% de satisfacción estudiantil']],
            ['Red de Colegios Innovadores', 'Implementación de aulas digitales en 25 colegios.', ['5.000 estudiantes beneficiados', '45% de mejora en calificaciones', '100% de padres conectados']],
        ],
    },
    {
        slug: 'finanzas',
        name: 'Finanzas',
        seo: [
            'Soluciones Financieras y Banca Digital | Devanthos',
            'Desarrollamos soluciones financieras seguras y escalables. Banca digital, fintech, pagos electrónicos y más con máxima seguridad.',
        ],
        title: 'Fintech del futuro.',
        lead: 'Desarrollamos soluciones financieras seguras. Desde banca digital hasta plataformas de inversión, cumpliendo con las regulaciones más estrictas.',
        features: [
            'Seguridad y confianza garantizada.',
            'El sector financiero requiere los más altos estándares de seguridad. Nuestras soluciones cumplen con las regulaciones internacionales.',
        ],
        featureItems: [
            ['shield', 'Seguridad PCI DSS', 'Cumplimiento con estándares de seguridad financiera internacional.'],
            ['lock', 'Encriptación avanzada', 'Protección de datos con encriptación AES-256 y protocolos seguros.'],
            ['cloud', 'Escalabilidad', 'Arquitectura cloud que se adapta al crecimiento de tu negocio.'],
        ],
        solutions: [
            'Soluciones financieras integrales.',
            'Desde banca tradicional hasta fintech disruptivas, creamos soluciones que transforman la industria financiera.',
        ],
        solutionItems: [
            ['phone', 'Banca digital', 'Plataformas bancarias modernas y seguras.', ['Aplicaciones móviles bancarias', 'Banca online con 2FA', 'Gestión de cuentas en tiempo real', 'Transferencias y pagos digitales']],
            ['wallet', 'Soluciones fintech', 'Soluciones innovadoras para fintech.', ['Procesamiento de pagos', 'Wallets digitales', 'Préstamos automatizados', 'Inversiones con roboadvisor']],
            ['chart', 'Gestión de inversiones', 'Plataformas para gestión de portfolios.', ['Dashboard de inversiones', 'Análisis de riesgo automatizado', 'Reportes de rendimiento', 'Alertas de mercado en tiempo real']],
        ],
        extras: [
            {
                head: ['Cumplimiento regulatorio.', 'Nuestras soluciones cumplen con los estándares y regulaciones más exigentes de la industria financiera.'],
                items: [
                    ['Nivel 1', 'PCI DSS', 'Estándar de seguridad para datos de tarjetas de pago.'],
                    ['Compliant', 'SOX', 'Ley Sarbanes-Oxley para transparencia financiera.'],
                    ['Certified', 'GDPR', 'Reglamento general de protección de datos.'],
                    ['Certified', 'ISO 27001', 'Estándar internacional de seguridad de la información.'],
                ],
            },
            {
                head: ['Seguridad de nivel bancario.', 'Implementamos múltiples capas de seguridad para proteger los datos financieros más sensibles.'],
                items: [
                    ['01', 'Tokenización', 'Reemplazamos datos sensibles con tokens seguros.'],
                    ['02', 'Detección de fraude', 'IA para detectar patrones fraudulentos en tiempo real.'],
                    ['03', 'Auditoría completa', 'Logs detallados de todas las transacciones.'],
                ],
            },
        ],
        benefits: [
            'Resultados comprobados.',
            'Ayudamos a instituciones financieras a reducir costos, aumentar eficiencia y mejorar la experiencia del cliente.',
        ],
        benefitItems: [
            'Reducción del 60% en costos operativos',
            'Procesamiento de transacciones 10x más rápido',
            '99.99% de disponibilidad del sistema',
            'Cumplimiento automático de regulaciones',
            'Detección de fraude en tiempo real',
            'Integración con más de 50 bancos',
        ],
        stats: [['$1B+', 'Transacciones procesadas'], ['99.99%', 'Uptime garantizado'], ['2M+', 'Usuarios activos'], ['0.001%', 'Tasa de fraude']],
        cases: 'Cómo ayudamos a instituciones financieras a transformar digitalmente sus operaciones.',
        caseItems: [
            ['Banco Digital Innovador', 'Lanzamiento de banco 100% digital.', ['500k usuarios en el primer año', '40% de reducción en costos vs banca tradicional', 'Apertura de cuenta en 5 minutos']],
            ['Fintech de Préstamos', 'Plataforma de microcréditos automatizada.', ['$100M procesados en préstamos', 'Aprobación automática en 2 minutos', 'Tasa de morosidad 30% menor']],
        ],
    },
    {
        slug: 'salud',
        name: 'Salud',
        seo: [
            'Telemedicina y Gestión Hospitalaria Digital | Devanthos',
            'Desarrollamos soluciones tecnológicas innovadoras para el sector salud. Telemedicina, gestión hospitalaria, historias clínicas digitales y más.',
        ],
        title: 'Tecnología que cuida a tus pacientes.',
        lead: 'Desarrollamos soluciones para hospitales, clínicas y profesionales de la salud. Mejorá la atención al paciente y optimizá tus procesos.',
        features: [
            'Características especializadas.',
            'Soluciones diseñadas para el sector salud, cumpliendo con las regulaciones y estándares necesarios.',
        ],
        featureItems: [
            ['shield', 'Cumplimiento HIPAA', 'Cumplimiento de las regulaciones de privacidad médica.'],
            ['plug', 'Interoperabilidad', 'Integración con sistemas existentes y estándares HL7 FHIR.'],
            ['users', 'Multiusuario', 'Soporte para médicos, pacientes, administradores y personal de apoyo.'],
        ],
        solutions: [
            'Nuestras soluciones para salud.',
            'Desde telemedicina hasta gestión hospitalaria completa, cubrimos las necesidades tecnológicas del sector.',
        ],
        solutionItems: [
            ['heart', 'Telemedicina', 'Plataformas para consultas médicas remotas.', ['Videoconsultas seguras', 'Historial médico digital', 'Prescripciones electrónicas', 'Integración con dispositivos médicos']],
            ['cal', 'Gestión de turnos', 'Sistemas de reserva y gestión de citas médicas.', ['Calendario inteligente', 'Recordatorios automáticos', 'Gestión de lista de espera', 'Sincronización multiplataforma']],
            ['file', 'Historia clínica digital', 'Sistemas seguros para el manejo de registros médicos.', ['Almacenamiento seguro HIPAA', 'Acceso controlado por roles', 'Búsqueda avanzada', 'Backup automático']],
        ],
        extras: [
            {
                head: ['Seguridad y privacidad garantizada.', 'La información médica es altamente sensible. Implementamos los más altos estándares de seguridad y cumplimiento normativo.'],
                items: [
                    ['01', 'Encriptación end-to-end', 'Todos los datos se encriptan en tránsito y en reposo.'],
                    ['02', 'Auditorías regulares', 'Auditorías de seguridad y penetration testing.'],
                    ['03', 'Backup redundante', 'Múltiples copias de seguridad en ubicaciones seguras.'],
                ],
            },
        ],
        benefits: [
            'Beneficios comprobados.',
            'Nuestras soluciones demostraron mejoras en la eficiencia operativa y la calidad de atención médica.',
        ],
        benefitItems: [
            'Reducción de costos operativos de hasta 40%',
            'Mejora en la eficiencia del personal médico',
            'Mayor satisfacción del paciente',
            'Acceso 24/7 a información médica',
            'Reducción de errores médicos',
            'Cumplimiento de regulaciones de salud',
        ],
        stats: [['98%', 'Disponibilidad del sistema'], ['45%', 'Reducción de costos'], ['10k+', 'Pacientes atendidos'], ['24/7', 'Soporte técnico']],
        cases: 'Cómo ayudamos a instituciones de salud a transformar digitalmente sus operaciones.',
        caseItems: [
            ['Clínica San Rafael', 'Implementación de sistema integral de gestión hospitalaria.', ['45% de reducción en tiempos de espera', '60% menos errores en prescripciones', '30% más satisfacción del paciente']],
            ['Red de Centros Médicos', 'Plataforma de telemedicina para 15 centros médicos.', ['5.000+ consultas remotas mensuales', '25% de reducción en costos operativos', 'Expansión a zonas rurales']],
        ],
    },
    {
        slug: 'tecnologia',
        name: 'Tecnología',
        seo: [
            'Infraestructura Cloud, IA y DevOps | Devanthos',
            'Desarrollamos soluciones tecnológicas avanzadas. Cloud, AI, desarrollo de software, modernización y más para empresas tech.',
        ],
        title: 'Tecnología de vanguardia.',
        lead: 'Soluciones avanzadas para empresas tech. Desde arquitecturas cloud hasta IA, te ayudamos a liderar la innovación.',
        features: [
            'Excelencia tecnológica.',
            'Combinamos experiencia técnica profunda con las últimas innovaciones para crear soluciones que impulsan el crecimiento.',
        ],
        featureItems: [
            ['spark', 'Innovación tecnológica', 'Adoptamos las últimas tecnologías para mantenerte a la vanguardia.'],
            ['layers', 'Soluciones escalables', 'Arquitecturas que crecen con tu negocio sin comprometer el rendimiento.'],
            ['refresh', 'Desarrollo ágil', 'Metodologías ágiles para entregas rápidas y adaptación continua.'],
        ],
        solutions: [
            'Soluciones tecnológicas especializadas.',
            'Desde cloud computing hasta inteligencia artificial, ofrecemos soluciones completas para empresas tecnológicas.',
        ],
        solutionItems: [
            ['cloud', 'Arquitectura cloud', 'Infraestructura escalable y resiliente en la nube.', ['Migración a AWS, Azure, GCP', 'Microservicios y contenedores', 'CI/CD automatizado', 'Monitoreo y observabilidad']],
            ['code', 'Desarrollo de software', 'Soluciones personalizadas con tecnologías modernas.', ['Aplicaciones web y móviles', 'APIs REST y GraphQL', 'Arquitectura serverless', 'Desarrollo ágil y DevOps']],
            ['spark', 'Inteligencia artificial', 'IA y machine learning para automatización.', ['Chatbots inteligentes', 'Análisis predictivo', 'Procesamiento de lenguaje natural', 'Computer vision']],
        ],
        extras: [
            {
                head: ['Nuestro stack tecnológico.', 'Trabajamos con las tecnologías más demandadas del mercado, garantizando soluciones modernas y escalables.'],
                items: [
                    ['01', 'Frontend', '', ['React', 'Next.js', 'Vue.js', 'Astro', 'TypeScript', 'Tailwind CSS']],
                    ['02', 'Backend', '', ['Node.js', 'Python', 'Go', 'Java', 'PostgreSQL', 'MongoDB']],
                    ['03', 'Mobile', '', ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo']],
                    ['04', 'Cloud & DevOps', '', ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions']],
                    ['05', 'IA & Data', '', ['TensorFlow', 'PyTorch', 'Pandas', 'Apache Spark', 'Elasticsearch']],
                    ['06', 'Seguridad', '', ['OAuth', 'JWT', 'HTTPS', 'Penetration Testing', 'OWASP']],
                ],
            },
            {
                head: ['Servicios especializados.', 'Servicios técnicos para empresas que necesitan expertise profundo en tecnología.'],
                items: [
                    ['Consultoría', 'Consultoría tecnológica', 'Análisis y recomendaciones para tu stack tecnológico.', ['Auditoría técnica', 'Roadmap tecnológico', 'Arquitectura', 'Plan de migración']],
                    ['Legacy', 'Modernización de legacy', 'Actualizá sistemas obsoletos con tecnologías modernas.', ['Análisis del sistema', 'Estrategia de migración', 'Implementación gradual', 'Capacitación']],
                    ['Performance', 'Optimización de performance', 'Mejorá el rendimiento de tus aplicaciones existentes.', ['Análisis de performance', 'Cuellos de botella', 'Optimizaciones', 'Monitoreo continuo']],
                ],
            },
        ],
        benefits: [
            'Impacto tecnológico medible.',
            'Nuestras soluciones demostraron mejoras significativas en performance, escalabilidad y costos operativos.',
        ],
        benefitItems: [
            'Reducción del 60% en time-to-market',
            'Mejora del 80% en performance',
            '99.9% de uptime garantizado',
            'Arquitecturas que escalan automáticamente',
            'Seguridad enterprise-grade',
            'Monitoreo y alertas 24/7',
        ],
        stats: [['10M+', 'Requests procesados por día'], ['99.99%', 'Uptime garantizado'], ['50+', 'Tecnologías dominadas'], ['24/7', 'Monitoreo activo']],
        cases: 'Cómo ayudamos a empresas tech a escalar y optimizar sus soluciones.',
        caseItems: [
            ['Startup de Fintech', 'Arquitectura serverless para procesamiento de pagos.', ['99.99% de disponibilidad', '10k transacciones por segundo', '50% menos costo de infraestructura'], ['AWS Lambda', 'DynamoDB', 'API Gateway', 'React']],
            ['E-commerce Enterprise', 'Migración de monolito a microservicios.', ['5x más rápido para desplegar', '90% menos downtime', 'Escalabilidad horizontal automática'], ['Kubernetes', 'Node.js', 'PostgreSQL', 'Redis']],
        ],
    },
];

const EN: Industry[] = [
    {
        slug: 'educacion',
        name: 'Education',
        seo: [
            'EdTech Solutions and Virtual Classrooms | Devanthos',
            'We build innovative education platforms. E-learning, academic management, virtual classrooms and more to transform education.',
        ],
        title: 'The future of education.',
        lead: 'We transform education with technology. From virtual classrooms to academic management systems, we build solutions that improve learning.',
        features: [
            'Advanced education technology.',
            'Our education platforms include the latest technological innovations to create exceptional learning experiences.',
        ],
        featureItems: [
            ['layout', 'Cross-platform access', 'Access from computers, tablets and smartphones with the same experience.'],
            ['chart', 'Learning analytics', 'Detailed metrics on academic performance and student engagement.'],
            ['award', 'Gamification', 'Game elements that boost motivation and participation.'],
        ],
        solutions: [
            'Complete education solutions.',
            'From K-12 to corporate training, we have a solution for every level of education.',
        ],
        solutionItems: [
            ['cap', 'E-learning platforms', 'Complete online learning systems.', ['Interactive virtual classrooms', 'Course and content management', 'Online assessments and exams', 'Progress tracking']],
            ['users', 'Academic management', 'End-to-end systems for school administration.', ['Student and teacher management', 'Schedules and academic calendar', 'Grades and reports', 'Institutional communication']],
            ['book', 'Digital libraries', 'Digital repositories of learning resources.', ['Digital resource catalog', 'Advanced search', 'Secure remote access', 'Digital lending management']],
        ],
        extras: [
            {
                head: ['For every level.', 'We tailor our solutions to the specific needs of each level of education.'],
                items: [
                    ['01', 'K-12 education', 'Solutions for primary and secondary schools.', ['Classroom management', 'Parent communication', 'Interactive activities']],
                    ['02', 'Higher education', 'Platforms for universities and colleges.', ['Virtual campus', 'Collaborative research', 'Degree management']],
                    ['03', 'Corporate learning', 'Training and talent development for companies.', ['Corporate courses', 'Certifications', 'Digital onboarding']],
                    ['04', 'Continuing education', 'Ongoing professional training programs.', ['Microlearning', 'Professional certifications', 'Learning paths']],
                ],
            },
            {
                head: ['Cutting-edge technology.', 'We use the best technologies to build robust, scalable and easy-to-use education platforms.'],
                items: [
                    ['AI', 'Artificial intelligence', 'Personalized learning and smart recommendations.'],
                    ['VR', 'Virtual reality', 'Immersive experiences for virtual labs.'],
                    ['Blockchain', 'Digital credentials', 'Secure, tamper-proof certificates.'],
                ],
            },
        ],
        benefits: [
            'Measurable impact on education.',
            'Our solutions have shown significant improvements in academic performance and institutional efficiency.',
        ],
        benefitItems: [
            '65% increase in student engagement',
            '40% reduction in administrative costs',
            '50% improvement in academic tracking',
            '24/7 access to learning resources',
            'Efficient communication between stakeholders',
            'Automated performance reports',
        ],
        stats: [['50k+', 'Active students'], ['200+', 'Institutions'], ['98%', 'Satisfaction'], ['24/7', 'Availability']],
        cases: 'How we transformed the learning experience at different institutions.',
        caseItems: [
            ['Northern Digital University', 'Complete digital transformation of a university campus.', ['15,000 students on the virtual platform', '80% reduction in manual processes', '95% student satisfaction']],
            ['Innovative Schools Network', 'Digital classrooms rolled out across 25 schools.', ['5,000 students benefited', '45% improvement in grades', '100% of parents connected']],
        ],
    },
    {
        slug: 'finanzas',
        name: 'Finance',
        seo: [
            'Financial Solutions and Digital Banking | Devanthos',
            'We build secure, scalable financial solutions. Digital banking, fintech, electronic payments and more with top-tier security.',
        ],
        title: 'The future of fintech.',
        lead: 'We build secure financial solutions. From digital banking to investment platforms, compliant with the strictest regulations.',
        features: [
            'Guaranteed security and trust.',
            'The financial sector demands the highest security standards. Our solutions comply with international regulations.',
        ],
        featureItems: [
            ['shield', 'PCI DSS security', 'Compliance with international financial security standards.'],
            ['lock', 'Advanced encryption', 'Data protection with AES-256 encryption and secure protocols.'],
            ['cloud', 'Scalability', 'Cloud architecture that adapts as your business grows.'],
        ],
        solutions: [
            'End-to-end financial solutions.',
            'From traditional banking to disruptive fintech, we build solutions that transform the financial industry.',
        ],
        solutionItems: [
            ['phone', 'Digital banking', 'Modern, secure banking platforms.', ['Mobile banking apps', 'Online banking with 2FA', 'Real-time account management', 'Digital transfers and payments']],
            ['wallet', 'Fintech solutions', 'Innovative solutions for fintech.', ['Payment processing', 'Digital wallets', 'Automated lending', 'Robo-advisor investing']],
            ['chart', 'Investment management', 'Platforms for portfolio management.', ['Investment dashboard', 'Automated risk analysis', 'Performance reports', 'Real-time market alerts']],
        ],
        extras: [
            {
                head: ['Regulatory compliance.', 'Our solutions meet the most demanding standards and regulations in the financial industry.'],
                items: [
                    ['Level 1', 'PCI DSS', 'Security standard for payment card data.'],
                    ['Compliant', 'SOX', 'Sarbanes-Oxley Act for financial transparency.'],
                    ['Certified', 'GDPR', 'General Data Protection Regulation.'],
                    ['Certified', 'ISO 27001', 'International information security standard.'],
                ],
            },
            {
                head: ['Bank-grade security.', 'We implement multiple layers of security to protect the most sensitive financial data.'],
                items: [
                    ['01', 'Tokenization', 'We replace sensitive data with secure tokens.'],
                    ['02', 'Fraud detection', 'AI that detects fraudulent patterns in real time.'],
                    ['03', 'Full audit trail', 'Detailed logs of every transaction.'],
                ],
            },
        ],
        benefits: [
            'Proven results.',
            'We help financial institutions cut costs, increase efficiency and improve the customer experience.',
        ],
        benefitItems: [
            '60% reduction in operating costs',
            '10x faster transaction processing',
            '99.99% system availability',
            'Automatic regulatory compliance',
            'Real-time fraud detection',
            'Integration with 50+ banks',
        ],
        stats: [['$1B+', 'Transactions processed'], ['99.99%', 'Guaranteed uptime'], ['2M+', 'Active users'], ['0.001%', 'Fraud rate']],
        cases: 'How we help financial institutions digitally transform their operations.',
        caseItems: [
            ['Innovative Digital Bank', 'Launch of a 100% digital bank.', ['500k users in the first year', '40% lower costs vs. traditional banking', 'Account opening in 5 minutes']],
            ['Lending Fintech', 'Automated microcredit platform.', ['$100M processed in loans', 'Automatic approval in 2 minutes', '30% lower default rate']],
        ],
    },
    {
        slug: 'salud',
        name: 'Healthcare',
        seo: [
            'Telemedicine and Digital Hospital Management | Devanthos',
            'We build innovative technology solutions for healthcare. Telemedicine, hospital management, electronic health records and more.',
        ],
        title: 'Technology that cares for your patients.',
        lead: 'We build solutions for hospitals, clinics and healthcare professionals. Improve patient care and streamline your processes.',
        features: [
            'Specialized features.',
            'Solutions designed for healthcare, compliant with the required regulations and standards.',
        ],
        featureItems: [
            ['shield', 'HIPAA compliance', 'Compliance with medical privacy regulations.'],
            ['plug', 'Interoperability', 'Integration with existing systems and HL7 FHIR standards.'],
            ['users', 'Multi-user', 'Support for doctors, patients, administrators and support staff.'],
        ],
        solutions: [
            'Our healthcare solutions.',
            'From telemedicine to full hospital management, we cover the sector’s technology needs.',
        ],
        solutionItems: [
            ['heart', 'Telemedicine', 'Platforms for remote medical consultations.', ['Secure video consultations', 'Digital medical history', 'E-prescriptions', 'Medical device integration']],
            ['cal', 'Appointment management', 'Booking and medical appointment management systems.', ['Smart calendar', 'Automatic reminders', 'Waitlist management', 'Cross-platform sync']],
            ['file', 'Electronic health records', 'Secure systems for handling medical records.', ['HIPAA-secure storage', 'Role-based access control', 'Advanced search', 'Automatic backup']],
        ],
        extras: [
            {
                head: ['Guaranteed security and privacy.', 'Medical information is highly sensitive. We apply the highest standards of security and regulatory compliance.'],
                items: [
                    ['01', 'End-to-end encryption', 'All data is encrypted in transit and at rest.'],
                    ['02', 'Regular audits', 'Security audits and penetration testing.'],
                    ['03', 'Redundant backup', 'Multiple backups in secure locations.'],
                ],
            },
        ],
        benefits: [
            'Proven benefits.',
            'Our solutions have shown improvements in operational efficiency and quality of care.',
        ],
        benefitItems: [
            'Up to 40% lower operating costs',
            'More efficient medical staff',
            'Higher patient satisfaction',
            '24/7 access to medical information',
            'Fewer medical errors',
            'Compliance with health regulations',
        ],
        stats: [['98%', 'System availability'], ['45%', 'Cost reduction'], ['10k+', 'Patients served'], ['24/7', 'Technical support']],
        cases: 'How we help healthcare institutions digitally transform their operations.',
        caseItems: [
            ['San Rafael Clinic', 'Rollout of an end-to-end hospital management system.', ['45% shorter waiting times', '60% fewer prescription errors', '30% higher patient satisfaction']],
            ['Medical Centers Network', 'Telemedicine platform for 15 medical centers.', ['5,000+ remote consultations per month', '25% lower operating costs', 'Expansion to rural areas']],
        ],
    },
    {
        slug: 'tecnologia',
        name: 'Technology',
        seo: [
            'Cloud Infrastructure, AI and DevOps | Devanthos',
            'We build advanced technology solutions. Cloud, AI, software development, modernization and more for tech companies.',
        ],
        title: 'Cutting-edge technology.',
        lead: 'Advanced solutions for tech companies. From cloud architectures to AI, we help you lead innovation.',
        features: [
            'Technical excellence.',
            'We combine deep technical expertise with the latest innovations to build solutions that drive growth.',
        ],
        featureItems: [
            ['spark', 'Technological innovation', 'We adopt the latest technologies to keep you ahead.'],
            ['layers', 'Scalable solutions', 'Architectures that grow with your business without compromising performance.'],
            ['refresh', 'Agile development', 'Agile methodologies for fast delivery and continuous adaptation.'],
        ],
        solutions: [
            'Specialized technology solutions.',
            'From cloud computing to artificial intelligence, we offer complete solutions for tech companies.',
        ],
        solutionItems: [
            ['cloud', 'Cloud architecture', 'Scalable, resilient cloud infrastructure.', ['Migration to AWS, Azure, GCP', 'Microservices and containers', 'Automated CI/CD', 'Monitoring and observability']],
            ['code', 'Software development', 'Custom solutions with modern technologies.', ['Web and mobile apps', 'REST and GraphQL APIs', 'Serverless architecture', 'Agile development and DevOps']],
            ['spark', 'Artificial intelligence', 'AI and machine learning for automation.', ['Smart chatbots', 'Predictive analytics', 'Natural language processing', 'Computer vision']],
        ],
        extras: [
            {
                head: ['Our tech stack.', 'We work with the most in-demand technologies on the market, ensuring modern, scalable solutions.'],
                items: [
                    ['01', 'Frontend', '', ['React', 'Next.js', 'Vue.js', 'Astro', 'TypeScript', 'Tailwind CSS']],
                    ['02', 'Backend', '', ['Node.js', 'Python', 'Go', 'Java', 'PostgreSQL', 'MongoDB']],
                    ['03', 'Mobile', '', ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo']],
                    ['04', 'Cloud & DevOps', '', ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions']],
                    ['05', 'AI & Data', '', ['TensorFlow', 'PyTorch', 'Pandas', 'Apache Spark', 'Elasticsearch']],
                    ['06', 'Security', '', ['OAuth', 'JWT', 'HTTPS', 'Penetration Testing', 'OWASP']],
                ],
            },
            {
                head: ['Specialized services.', 'Technical services for companies that need deep technology expertise.'],
                items: [
                    ['Consulting', 'Technology consulting', 'Analysis and recommendations for your tech stack.', ['Technical audit', 'Technology roadmap', 'Architecture', 'Migration plan']],
                    ['Legacy', 'Legacy modernization', 'Upgrade outdated systems with modern technologies.', ['System analysis', 'Migration strategy', 'Gradual rollout', 'Training']],
                    ['Performance', 'Performance optimization', 'Boost the performance of your existing applications.', ['Performance analysis', 'Bottlenecks', 'Optimizations', 'Continuous monitoring']],
                ],
            },
        ],
        benefits: [
            'Measurable technology impact.',
            'Our solutions have shown significant improvements in performance, scalability and operating costs.',
        ],
        benefitItems: [
            '60% shorter time-to-market',
            '80% performance improvement',
            '99.9% guaranteed uptime',
            'Architectures that scale automatically',
            'Enterprise-grade security',
            '24/7 monitoring and alerts',
        ],
        stats: [['10M+', 'Requests processed per day'], ['99.99%', 'Guaranteed uptime'], ['50+', 'Technologies mastered'], ['24/7', 'Active monitoring']],
        cases: 'How we help tech companies scale and optimize their solutions.',
        caseItems: [
            ['Fintech Startup', 'Serverless architecture for payment processing.', ['99.99% availability', '10k transactions per second', '50% lower infrastructure cost'], ['AWS Lambda', 'DynamoDB', 'API Gateway', 'React']],
            ['Enterprise E-commerce', 'Migration from monolith to microservices.', ['5x faster deployments', '90% less downtime', 'Automatic horizontal scaling'], ['Kubernetes', 'Node.js', 'PostgreSQL', 'Redis']],
        ],
    },
];

// Portuguese comes from the shared dictionary (keyed by the Spanish text).
export const INDUSTRIES: Record<Lang, Industry[]> = { es: ES, en: EN, pt: lookup(PT, ES, EN) };
