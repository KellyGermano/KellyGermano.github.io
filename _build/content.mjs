// Todo el texto de la web y del CV. Después de editar: `node _build/build.mjs`.
// Regla: aquí solo entra lo que se pueda enseñar o explicar en una entrevista.

export const site = {
  name: "Kelly Santos",
  url: "https://kellygermano.com",
  email: "jobs@kellygermano.com",
  phone: "+34 640 20 36 68", // solo sale en el PDF
  linkedin: "linkedin.com/in/kellygermano",
  github: "github.com/KellyGermano",
};

const tools = (data, dev, env) => [
  [data, "Python, SQL, pandas"],
  [dev, "TypeScript, React, Node.js"],
  [env, "PostgreSQL, Git, Docker"],
];

const links = {
  demo: "/demand-forecasting/",
  forecasting: "https://github.com/KellyGermano/demand-forecasting",
  kit: "https://github.com/KellyGermano/encobox-data-survival-kit",
  encobox: "https://encobox.es",
  micasa: "https://micasaenbcn.es",
};

export const langs = {
  es: {
    home: "/", cv: "/cv/", pdf: "/cv/kelly-santos-cv.pdf",
    role: "Analista de datos y desarrolladora de software junior",
    intro: "Automatizo informes y desarrollo aplicaciones web para pequeñas empresas, sobre todo de logística. Busco un puesto junior que combine análisis de datos y desarrollo.",
    facts: [["Ubicación", "Barcelona, remoto o híbrido"], ["Idiomas", "Portugués nativo, español profesional, inglés en aprendizaje"]],
    ui: { projects: "Proyectos", experience: "Experiencia", education: "Formación", tools: "Herramientas", contact: "Contacto", profile: "Perfil", languages: "Idiomas", download: "Descargar CV (PDF)", home: "Volver a la web", photo: "Retrato de Kelly Santos", skip: "Ir al contenido", lang: "Idioma" },
    projects: [
      { title: "Pronóstico de demanda", text: "Modelo que estima la demanda diaria de 1 a 90 días y una API para consultarlo. Usa datos sintéticos.", tech: "Python, scikit-learn, FastAPI, Docker", links: [["Probar la demo", links.demo], ["Ver el código", links.forecasting]] },
      { title: "Panel de reparto", text: "Prototipo que limpia datos sintéticos de entregas y muestra pedidos, tiempos e ingresos por día.", tech: "Python, pandas, Streamlit", links: [["Ver el código", links.kit]] },
      { title: "Gestión de turnos", text: "Aplicación para una empresa de reparto: asignación de turnos, fichaje con geolocalización y aviso de solapes.", tech: "TypeScript, Node.js, PostgreSQL", note: "Código privado. Puedo enseñarlo en una entrevista." },
      { title: "IT Conecta Box", text: "Aplicación de gestión para pymes que reúne clientes, propuestas, contratos, proyectos y facturas.", tech: "TypeScript, Next.js, PostgreSQL", note: "Código privado. Puedo enseñarlo en una entrevista." },
      { title: "Webs para clientes", text: "Webs públicas de Encobox, empresa de reparto, y de Mi Casa, restaurante brasileño en Barcelona.", tech: "React, Tailwind CSS", links: [["encobox.es", links.encobox], ["micasaenbcn.es", links.micasa]] },
    ],
    experience: [
      { title: "Desarrollo web y análisis de datos, autónoma", place: "Barcelona, en remoto", dates: "Enero 2024 – actualidad", points: ["Webs y aplicaciones internas para Encobox, IT Conecta y Mi Casa.", "Datos de logística: extracción desde el ERP, indicadores semanales e informes de planificación.", "Automatización de informes y de tareas manuales."] },
      { title: "Cocinera", place: "Restaurante Flash Flash, Barcelona", dates: "2012 – 2022", points: ["Cocina de alto volumen: coordinación de equipo y cumplimiento de tiempos."] },
    ],
    education: [
      { title: "Posgrado en Data Science (en curso)", place: "Instituto Sendtko de Ensino Superior, online", dates: "Desde 2025" },
      { title: "Grado en Ingeniería de Software", place: "Universidad Unigran, Brasil", dates: "2021 – 2025", points: ["Trabajo final: modelo predictivo de demanda con FastAPI, Docker y GitHub Actions."] },
      { title: "Certificado de Ciberseguridad", place: "Google, Coursera", dates: "2024" },
    ],
    tools: tools("Datos", "Desarrollo", "Entorno"),
    legal: [["Privacidad", "/privacidad/"], ["Aviso legal", "/aviso-legal/"], ["Cookies", "/cookies/"]],
  },
  en: {
    home: "/en/", cv: "/en/cv/", pdf: "/cv/kelly-santos-cv-en.pdf",
    role: "Junior data analyst and software developer",
    intro: "I automate reports and build web applications for small companies, mostly in logistics. I am looking for a junior role that combines data analysis and development.",
    facts: [["Location", "Barcelona, remote or hybrid"], ["Languages", "Portuguese native, Spanish professional, English in progress"]],
    ui: { projects: "Projects", experience: "Experience", education: "Education", tools: "Tools", contact: "Contact", profile: "Profile", languages: "Languages", download: "Download CV (PDF)", home: "Back to the site", photo: "Portrait of Kelly Santos", skip: "Skip to content", lang: "Language" },
    projects: [
      { title: "Demand forecasting", text: "A model that estimates daily demand 1 to 90 days ahead, and an API to query it. It uses synthetic data.", tech: "Python, scikit-learn, FastAPI, Docker", links: [["Try the demo (in Spanish)", links.demo], ["View the code", links.forecasting]] },
      { title: "Delivery dashboard", text: "A prototype that cleans synthetic delivery data and shows orders, times and revenue per day.", tech: "Python, pandas, Streamlit", links: [["View the code", links.kit]] },
      { title: "Shift management", text: "An application for a delivery company: shift assignment, clock-in with geolocation and overlap warnings.", tech: "TypeScript, Node.js, PostgreSQL", note: "Private code. I can show it in an interview." },
      { title: "IT Conecta Box", text: "A management application for small companies that brings together clients, proposals, contracts, projects and invoices.", tech: "TypeScript, Next.js, PostgreSQL", note: "Private code. I can show it in an interview." },
      { title: "Client websites", text: "Public websites for Encobox, a delivery company, and Mi Casa, a Brazilian restaurant in Barcelona.", tech: "React, Tailwind CSS", links: [["encobox.es", links.encobox], ["micasaenbcn.es", links.micasa]] },
    ],
    experience: [
      { title: "Web development and data analysis, freelance", place: "Barcelona, remote", dates: "January 2024 – present", points: ["Websites and internal applications for Encobox, IT Conecta and Mi Casa.", "Logistics data: extraction from the ERP, weekly indicators and planning reports.", "Automation of reports and manual tasks."] },
      { title: "Cook", place: "Restaurante Flash Flash, Barcelona", dates: "2012 – 2022", points: ["High-volume kitchen: team coordination and meeting service times."] },
    ],
    education: [
      { title: "Postgraduate in Data Science (in progress)", place: "Instituto Sendtko de Ensino Superior, online", dates: "Since 2025" },
      { title: "Bachelor's degree in Software Engineering", place: "Universidade Unigran, Brazil", dates: "2021 – 2025", points: ["Final project: demand forecasting model with FastAPI, Docker and GitHub Actions."] },
      { title: "Cybersecurity Certificate", place: "Google, Coursera", dates: "2024" },
    ],
    tools: tools("Data", "Development", "Environment"),
    legal: [["Privacy", "/en/privacy/"], ["Legal notice", "/en/legal-notice/"], ["Cookies", "/en/cookies/"]],
  },
  pt: {
    home: "/pt/", cv: "/pt/cv/", pdf: "/cv/kelly-santos-cv-pt.pdf",
    role: "Analista de dados e desenvolvedora de software júnior",
    intro: "Automatizo relatórios e desenvolvo aplicações web para pequenas empresas, principalmente de logística. Busco uma vaga júnior que combine análise de dados e desenvolvimento.",
    facts: [["Localização", "Barcelona, remoto ou híbrido"], ["Idiomas", "Português nativo, espanhol profissional, inglês em aprendizado"]],
    ui: { projects: "Projetos", experience: "Experiência", education: "Formação", tools: "Ferramentas", contact: "Contato", profile: "Perfil", languages: "Idiomas", download: "Baixar CV (PDF)", home: "Voltar ao site", photo: "Retrato de Kelly Santos", skip: "Ir para o conteúdo", lang: "Idioma" },
    projects: [
      { title: "Previsão de demanda", text: "Modelo que estima a demanda diária de 1 a 90 dias e uma API para consultá-lo. Usa dados sintéticos.", tech: "Python, scikit-learn, FastAPI, Docker", links: [["Testar a demo (em espanhol)", links.demo], ["Ver o código", links.forecasting]] },
      { title: "Painel de entregas", text: "Protótipo que limpa dados sintéticos de entregas e mostra pedidos, tempos e receita por dia.", tech: "Python, pandas, Streamlit", links: [["Ver o código", links.kit]] },
      { title: "Gestão de turnos", text: "Aplicação para uma empresa de entregas: atribuição de turnos, registro de ponto com geolocalização e aviso de sobreposições.", tech: "TypeScript, Node.js, PostgreSQL", note: "Código privado. Posso mostrar em uma entrevista." },
      { title: "IT Conecta Box", text: "Aplicação de gestão para pequenas empresas que reúne clientes, propostas, contratos, projetos e faturas.", tech: "TypeScript, Next.js, PostgreSQL", note: "Código privado. Posso mostrar em uma entrevista." },
      { title: "Sites para clientes", text: "Sites públicos da Encobox, empresa de entregas, e do Mi Casa, restaurante brasileiro em Barcelona.", tech: "React, Tailwind CSS", links: [["encobox.es", links.encobox], ["micasaenbcn.es", links.micasa]] },
    ],
    experience: [
      { title: "Desenvolvimento web e análise de dados, autônoma", place: "Barcelona, remoto", dates: "Janeiro 2024 – atualmente", points: ["Sites e aplicações internas para Encobox, IT Conecta e Mi Casa.", "Dados de logística: extração do ERP, indicadores semanais e relatórios de planejamento.", "Automação de relatórios e de tarefas manuais."] },
      { title: "Cozinheira", place: "Restaurante Flash Flash, Barcelona", dates: "2012 – 2022", points: ["Cozinha de alto volume: coordenação de equipe e cumprimento de tempos."] },
    ],
    education: [
      { title: "Pós-graduação em Data Science (em andamento)", place: "Instituto Sendtko de Ensino Superior, online", dates: "Desde 2025" },
      { title: "Graduação em Engenharia de Software", place: "Universidade Unigran, Brasil", dates: "2021 – 2025", points: ["Trabalho final: modelo preditivo de demanda com FastAPI, Docker e GitHub Actions."] },
      { title: "Certificado de Cibersegurança", place: "Google, Coursera", dates: "2024" },
    ],
    tools: tools("Dados", "Desenvolvimento", "Ambiente"),
    legal: [["Privacidade", "/pt/privacidade/"], ["Aviso legal", "/pt/aviso-legal/"], ["Cookies", "/pt/cookies/"]],
  },
};

// Páginas legales: [ruta, título, párrafos] por tipo e idioma.
export const legal = {
  privacy: {
    es: ["/privacidad/", "Política de privacidad", ["Esta web no tiene formularios, analítica ni publicidad.", "Si me escribes por correo, uso tus datos solo para responderte y los conservo el tiempo necesario para atender tu consulta. No los cedo a terceros salvo obligación legal.", `La responsable del tratamiento es Kelly Santos. Puedes ejercer tus derechos de acceso, rectificación, supresión y oposición escribiendo a ${site.email}, o reclamar ante la Agencia Española de Protección de Datos.`]],
    en: ["/en/privacy/", "Privacy policy", ["This site has no forms, analytics or advertising.", "If you email me, I use your data only to reply and keep it only as long as needed to handle your enquiry. I do not share it with third parties unless the law requires it.", `The data controller is Kelly Santos. You can exercise your rights of access, rectification, erasure and objection by writing to ${site.email}, or file a complaint with the Spanish Data Protection Agency.`]],
    pt: ["/pt/privacidade/", "Política de privacidade", ["Este site não tem formulários, análise de visitas nem publicidade.", "Se você me escrever por e-mail, uso seus dados apenas para responder e os mantenho pelo tempo necessário para atender à sua consulta. Não os cedo a terceiros, exceto por obrigação legal.", `A responsável pelo tratamento é Kelly Santos. Você pode exercer seus direitos de acesso, retificação, apagamento e oposição escrevendo para ${site.email}, ou reclamar à Agência Espanhola de Proteção de Dados.`]],
  },
  notice: {
    es: ["/aviso-legal/", "Aviso legal", ["Este sitio web es el portfolio profesional de Kelly Santos, con sede en Barcelona, España. Su finalidad es informativa y de contacto.", "Los contenidos, textos y elementos gráficos son propiedad de su autora salvo que se indique lo contrario. Queda prohibida su reproducción sin autorización.", `Para cualquier cuestión relacionada con este aviso, puedes escribir a ${site.email}.`]],
    en: ["/en/legal-notice/", "Legal notice", ["This website is the professional portfolio of Kelly Santos, based in Barcelona, Spain. Its purpose is to provide information and a way to get in touch.", "The content, texts and graphics belong to their author unless stated otherwise. They may not be reproduced without permission.", `For any question about this notice, write to ${site.email}.`]],
    pt: ["/pt/aviso-legal/", "Aviso legal", ["Este site é o portfólio profissional de Kelly Santos, com sede em Barcelona, Espanha. Sua finalidade é informativa e de contato.", "Os conteúdos, textos e elementos gráficos são propriedade de sua autora, salvo indicação em contrário. É proibida a reprodução sem autorização.", `Para qualquer questão sobre este aviso, escreva para ${site.email}.`]],
  },
  cookies: {
    es: ["/cookies/", "Política de cookies", ["Esta web no utiliza cookies."]],
    en: ["/en/cookies/", "Cookie policy", ["This site does not use cookies."]],
    pt: ["/pt/cookies/", "Política de cookies", ["Este site não utiliza cookies."]],
  },
};

// Páginas antiguas que ahora viven en la portada. Se conservan como redirección.
export const redirects = {
  "/proyectos/": "/#proyectos", "/en/projects/": "/en/#proyectos", "/pt/projetos/": "/pt/#proyectos",
  "/sobre-mi/": "/", "/en/about/": "/en/", "/pt/sobre-mim/": "/pt/",
};
