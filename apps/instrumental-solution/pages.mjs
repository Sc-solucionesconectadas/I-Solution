import {publishedProducts,categoriesWithProducts,categoryPath,searchPath,PAGE_SIZE} from './catalogue-taxonomy.js';
import {collection,retiredCatalogue} from './collection-pages.mjs';
import {e,arrow,icon,button,catalogueButton,photo,closingCta,manualTeaser,serviceCards,productPath} from './components.mjs';
import {catalogue,product,downloads} from './catalog-pages.mjs';
import {company,proposal,services,team,contact} from './institutional-pages.mjs';

function home(ctx) {
  return `<section class="home-photo-hero" aria-labelledby="inicio-titulo">${photo(ctx,'inicio-hero','',{hero:true,className:'home-photo-background',sizes:'(max-width:700px) 1400px, 100vw'})}<div class="container"><div class="home-photo-copy"><h1 id="inicio-titulo">Instrumentación industrial.<br><span>Medir para decidir mejor.</span></h1><p>Equipos para <strong>caudal, nivel, presión y análisis de líquidos</strong>. Tecnología y servicio técnico para tus procesos industriales.</p><div class="hero-actions">${button(ctx.href('productos/'),'Explorar instrumentos','light')}${catalogueButton(ctx,'Ver catálogo digital','glass')}</div></div></div></section>
  <section class="section"><div class="container"><div class="section-heading" data-reveal><div><h2>Cada medición,<br>la tecnología adecuada.</h2></div><p>Explorá nuestras líneas de <strong>medición y control</strong> o consultá por el equipo que necesita tu proceso.</p></div><div class="family-grid">${categoriesWithProducts(ctx.products).map(f=>`<a class="family-card" href="${ctx.href(categoryPath(f))}" data-reveal><span class="line-icon">${icon(ctx.site.families.find(item=>item.name===f.family)?.icon)}</span><h3>${e(f.name)}</h3><p>${e(f.description)}</p><span class="family-arrow"><span>Ver instrumentos</span>${arrow}</span></a>`).join('')}</div></div></section>
  <section class="section company-teaser"><div class="container editorial-split"><div class="editorial-photo">${photo(ctx,'empresa','Instrumentación y control en un entorno industrial')}</div><div data-reveal><h2>Conocimiento técnico.<br>Atención cercana.</h2><p>Desde 2016 acercamos <strong>instrumentos de medición y asistencia técnica</strong> a empresas del mercado nacional.</p><p>Conocé nuestra historia, la propuesta de i-Solution y las personas que forman parte del equipo.</p><div class="hero-actions">${button(ctx.href('quienes-somos/'),'Quiénes somos')}${button(ctx.href('nuestra-propuesta/'),'Nuestra propuesta','outline')}</div></div></div></section>
  <section class="section"><div class="container"><div class="section-heading" data-reveal><div><h2>Equipos y asistencia.<br>Una propuesta integral.</h2></div><div><p>Laboratorio, intervenciones en planta, calibración, automatización y mantenimiento analítico.</p><a class="text-link" href="${ctx.href('servicios/')}">Conocer todos los servicios ${arrow}</a></div></div><div class="service-grid home-services">${serviceCards(ctx,3)}</div></div></section>${manualTeaser(ctx)}${closingCta(ctx,'inicio')}`;
}

export const pages = (input,copy={}) => {
 const products=publishedProducts(input);
 const retired=new Map(input.filter(p=>p.active===false).map(p=>[p.slug,p]));
 // Older editorial exports already omitted this public URL.
 if(!retired.has('programador-siemens'))retired.set('programador-siemens',{slug:'programador-siemens',name:'Programador Siemens'});
 for(const p of copy.retiredProducts||[]){
   if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)||!p.name)throw new Error('Referencia retirada inválida.');
   retired.set(p.slug,p);
 }
 for(const p of products)retired.delete(p.slug);
 const collectionPages=[...categoriesWithProducts(products).flatMap(category=>Array.from({length:Math.ceil(products.filter(p=>p.family===category.family).length/PAGE_SIZE)},(_,i)=>({slug:categoryPath(category)+(i?`pagina/${i+1}/`:''),nav:'productos',collection:true,title:`${category.name}${i?` · Página ${i+1}`:''} | i-Solution`,description:`${category.description} Conocé las marcas, aplicaciones y documentos de sus instrumentos.${i?` Página ${i+1}.`:''}`,render:ctx=>collection(ctx,category,i+1)}))),...Array.from({length:Math.max(1,Math.ceil(products.length/PAGE_SIZE))},(_,i)=>({slug:searchPath+(i?`pagina/${i+1}/`:''),nav:'productos',collection:true,title:`Buscar instrumentos${i?` · Página ${i+1}`:''} | i-Solution`,description:`Encontrá instrumentos por nombre, marca o tecnología en el catálogo i-Solution.${i?` Página ${i+1}.`:''}`,render:ctx=>collection(ctx,null,i+1)}))];
 return [
  {slug:'',nav:'inicio',title:'Instrumentación industrial y control de procesos | i-Solution',description:'Equipos de caudal, nivel y presión, documentación técnica y servicios de instrumentación y automatización industrial. i-Solution, Rosario.',render:home},
  {slug:'productos/',nav:'productos',title:'Instrumentos de medición y control industrial | i-Solution',description:'Caudal, nivel, presión, análisis, PLC y HMI. Explorá instrumentos por categoría, marca y tecnología, con funcionamiento y documentos por equipo.',render:catalogue},
  {slug:'descargas/',nav:'productos',title:'Manuales y fichas técnicas por instrumento | i-Solution',description:'Documentación de radares de nivel y caudalímetros: manuales, fichas técnicas y guías de configuración relacionadas con cada producto.',render:downloads},
  {slug:'quienes-somos/',nav:'empresa',title:'Quiénes somos · Instrumentación y automatización | i-Solution',description:'Conocé i-Solution: empresa argentina de instrumentación, control y automatización industrial, con historia desde 2016 y atención cercana.',render:company},
  {slug:'nuestra-propuesta/',nav:'empresa',title:'Nuestra propuesta · Medición y control industrial | i-Solution',description:'Instrumentación, asesoramiento y servicios técnicos para tu aplicación industrial. Conocé la propuesta de medición, configuración y control de i-Solution.',render:proposal},
  {slug:'servicios/',nav:'servicios',title:'Calibración, asistencia e ingeniería de PLC | i-Solution',description:'Servicio técnico de laboratorio y en planta, contratos de calibración, ingeniería y programación de PLC, y mantenimiento de equipos analíticos en línea.',render:services},
  {slug:'equipo/',nav:'empresa',title:'Nuestro equipo · Gerencia, ventas y servicio técnico | i-Solution',description:'Conocé al equipo de i-Solution: gerencia, ventas y servicio técnico para la instrumentación y automatización de procesos industriales.',render:team},
  {slug:'contacto/',nav:'contacto',title:'Contacto y asesoramiento en instrumentación | i-Solution',description:'Contactá a i-Solution por instrumentos, documentación y asistencia técnica. Correos, WhatsApp y ubicación en Castellanos 317, Rosario, Santa Fe.',render:contact},
  ...collectionPages,
  ...[...retired.values()].map(p=>({slug:productPath(p),nav:'productos',redirectTo:'productos/',title:`Catálogo actualizado · ${p.name} (${p.slug}) | i-Solution`,description:`Consultá alternativas a ${p.name} en el catálogo actualizado de i-Solution (${p.slug}).`,render:retiredCatalogue})),
  ...products.map(p=>({slug:productPath(p),product:true,nav:'productos',title:`${p.name} · ${p.series} | i-Solution`,description:`${p.summary} Características y consulta por el instrumento.`,render:ctx=>product(ctx,p)})),
].map(page=>({...page,...copy.meta?.[page.slug]}));
};
