import {jsPDF} from 'jspdf'
import {sections} from './domain.js'

export function downloadReport(idea,result) {
  const pdf=new jsPDF()
  pdf.setProperties({title:idea.name+' — IdeaRoast AI validation report',author:'IdeaRoast AI — Ananta Bodha Tech'})
  let y=20
  function write(text,size,bold=false){
    pdf.setFont('helvetica',bold?'bold':'normal')
    pdf.setFontSize(size)
    const lineHeight=size*.46
    const lines=pdf.splitTextToSize(text,174)
    for(const line of lines){
      if(y+lineHeight>278){pdf.addPage();y=20}
      pdf.text(line,18,y)
      y+=lineHeight
    }
  }
  write('IDEAROAST AI  /  ANANTA BODHA TECH',10,true)
  y+=5
  write(idea.name,24,true)
  write(result.demo?'Sample validation report':'Validation report',11)
  write(result.verdict,13,true)
  write(result.provenance,10)
  y+=4
  sections.forEach((heading,i)=>{
    if(y>255){pdf.addPage();y=20}
    write((i+1)+'. '+heading,13,true)
    write(result.report[i],11)
    y+=5
  })
  const filename=idea.name.replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'')||'Idea'
  pdf.save(filename+'-IdeaRoast.pdf')
}
