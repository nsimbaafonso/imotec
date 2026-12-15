"use client";

export default function Mapa() {
  return (
    <section className="w-full">
      <iframe
        title="Localização da Imotec"
        src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d52626.879828267396!2d13.258469950415174!3d-8.985175254291802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1svila%20flor%20kilamba!5e1!3m2!1spt-PT!2sao!4v1797361122049!5m2!1spt-PT!2sao"
        className="block h-87.5 w-full border-0 sm:h-112.5 lg:h-125"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
