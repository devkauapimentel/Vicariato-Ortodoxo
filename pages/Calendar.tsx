import React from 'react';

const CalendarPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-4 md:pt-12 px-4 pb-20 container mx-auto max-w-4xl">
      
      {/* Header */}
      <div className="mb-8 text-center md:text-left">
        <span className="text-secondary font-bold uppercase tracking-widest text-xs md:text-sm block mb-2">
            Programação Litúrgica
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
            Calendário do Vicariato
        </h1>
        <p className="text-gray-600 max-w-2xl leading-relaxed">
            Consulte abaixo os horários das Divinas Liturgias, Vésperas e Festas Patronais das paróquias do Rio de Janeiro.
        </p>
      </div>

      {/* PDF Viewer Container */}
      <div className="bg-surface rounded-2xl shadow-luxury overflow-hidden border border-gray-100 relative h-[70vh] w-full">
        {/* 
            NOTE: Since we don't have a real PDF file, I'm using a placeholder logic.
            In a real app, `src` would be "/calendario.pdf"
        */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 text-gray-400 p-8 text-center">
            <div className="w-16 h-16 mb-4 rounded-full bg-gray-200 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
            </div>
            <h3 className="font-serif text-lg font-bold text-gray-600 mb-2">Visualizador de PDF</h3>
            <p className="text-sm mb-6">O arquivo <code>calendario.pdf</code> seria exibido aqui.</p>
            
            {/* Simulation of iframe behavior if file existed */}
            {/* <iframe src="/calendario.pdf" className="w-full h-full" title="Calendário"></iframe> */}
            
            <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium shadow-lg hover:bg-red-900 transition-colors">
                Baixar PDF
            </button>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h4 className="font-serif font-bold text-primary mb-2">Catedral de São Nicolau</h4>
            <p className="text-sm text-gray-600">Rua Gomes Freire, Rio de Janeiro</p>
            <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="font-medium">Sábado</span>
                    <span>18:00 (Vésperas)</span>
                </div>
                <div className="flex justify-between">
                    <span className="font-medium">Domingo</span>
                    <span>10:00 (Divina Liturgia)</span>
                </div>
            </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <h4 className="font-serif font-bold text-primary mb-2">Observações</h4>
             <p className="text-sm text-gray-600 leading-relaxed">
                 Os horários podem sofrer alterações em dias de festas maiores. Entre em contato com a secretaria para confirmação de batizados e casamentos.
             </p>
        </div>
      </div>

    </div>
  );
};

export default CalendarPage;