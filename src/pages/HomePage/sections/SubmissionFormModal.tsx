import React, { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import TextAnimation from '@/components/ui/TextAnimation';

export default function SubmissionFormModal({ trigger }: { trigger?: React.ReactNode }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:rekikwalaeddine@gmail.com?subject=Nouvelle soumission de ${encodeURIComponent(formData.name)}&body=Nom: ${encodeURIComponent(formData.name)}%0AEntreprise: ${encodeURIComponent(formData.company)}%0ATéléphone: ${encodeURIComponent(formData.phone)}%0ACourriel: ${encodeURIComponent(formData.email)}`;
    setIsSubmitted(true); 
  }; const defaultTrigger = ( <div className="w-content-width mx-auto flex justify-center">
      <Button text="Obtenir une soumission gratuite" variant="primary" />
    </div>
  );

  return (
    <div data-webild-section="submission-form-modal" id="submission-form-modal">
      <Modal trigger={trigger || defaultTrigger} title="" className="max-w-content-width p-0 overflow-hidden">
        <div className="flex flex-col md:flex-row h-full">
          <div className="flex-1 p-8 bg-background flex flex-col justify-center">
            {!isSubmitted ? (
              <>
                <TextAnimation
                  text="Obtenez une estimation gratuite."
                  variant="fade-blur"
                  gradientText={false}
                  tag="h2"
                  className="text-3xl md:text-4xl font-bold mb-8 text-foreground"
                />
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type="text"
                    name="name"
                    placeholder="Nom et prénom"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-card border-none rounded-full px-6 py-4 text-foreground"
                  />
                  <Input
                    type="text"
                    name="company"
                    placeholder="Nom de l'entreprise"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-card border-none rounded-full px-6 py-4 text-foreground"
                  />
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="Numéro de téléphone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-card border-none rounded-full px-6 py-4 text-foreground"
                  />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Courriel"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-card border-none rounded-full px-6 py-4 text-foreground"
                  />
                  <Button
                    text="Envoyer"
                    variant="primary"
                    className="w-full mt-4 py-4 rounded-full text-lg font-semibold"
                    onClick={() => {}}
                  />
                </form>
              </>
            ) : (
              <div className="text-center">
                <TextAnimation
                  text="Merci !"
                  variant="fade-blur"
                  gradientText={false}
                  tag="h2"
                  className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
                />
                <p className="text-accent text-lg">
                  Votre demande a été envoyée avec succès. Nous vous contacterons sous peu.
                </p>
              </div>
            )}
          </div>
          <div className="flex-1 bg-primary-cta p-8 text-primary-cta-text flex flex-col justify-center relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-8">Contactez-nous !</h3>
              <div className="space-y-6 text-lg">
                <p className="font-semibold text-2xl">514 207-1842</p>
                <p className="leading-relaxed">
                  522 C Rue des Forges,<br />
                  Trois-Rivières, QC G9A 2H5
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-full h-full opacity-20 pointer-events-none">
              <div className="absolute bottom-[-20%] right-[-10%] w-[120%] h-[120%] rounded-full bg-white blur-3xl mix-blend-overlay"></div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}