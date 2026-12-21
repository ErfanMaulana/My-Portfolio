"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { ModalDialog } from "@/components/modal-dialog";
import { useLanguage } from "@/i18n/language-provider";

type CredentialCategory = "certificate" | "achievement";
type CredentialFilter = "all" | CredentialCategory;

export function CredentialsGallery() {
  const { messages } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<CredentialFilter>("all");
  const [selectedCredentialId, setSelectedCredentialId] = useState<
    string | null
  >(null);
  const selectedCredential = messages.credentials.items.find(
    (credential) => credential.id === selectedCredentialId,
  );
  const visibleCredentials = messages.credentials.items.filter(
    (credential) =>
      activeFilter === "all" || credential.category === activeFilter,
  );
  const closeModal = useCallback(() => setSelectedCredentialId(null), []);
  function getCategoryLabel(category: string) {
    return category === "certificate"
      ? messages.credentials.categories.certificate
      : messages.credentials.categories.achievement;
  }

  const filters: { id: CredentialFilter; label: string }[] = [
    { id: "all", label: messages.credentials.filters.all },
    {
      id: "certificate",
      label: messages.credentials.filters.certificates,
    },
    {
      id: "achievement",
      label: messages.credentials.filters.achievements,
    },
  ];

  return (
    <section
      aria-labelledby="credentials-title"
      className="credentials section-wrap"
      id="credentials"
    >
      <div className="section-heading-row" data-reveal>
        <div>
          <p className="eyebrow">{messages.credentials.eyebrow}</p>
          <h2 className="section-title" id="credentials-title">
            {messages.credentials.title}
          </h2>
        </div>
        <p className="section-aside">{messages.credentials.description}</p>
      </div>

      <div
        aria-label={messages.credentials.filterLabel}
        className="credential-filters"
        role="group"
      >
        {filters.map(({ id, label }) => (
          <button
            aria-pressed={activeFilter === id}
            className={activeFilter === id ? "is-active" : undefined}
            key={id}
            onClick={() => setActiveFilter(id)}
            type="button"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="credentials-grid">
        {visibleCredentials.map((credential, index) => (
          <button
            aria-haspopup="dialog"
            className="credential-card"
            data-reveal
            data-reveal-stagger
            key={credential.id}
            onClick={() => setSelectedCredentialId(credential.id)}
            type="button"
          >
            <span
              aria-hidden={credential.imagePath ? undefined : true}
              className="credential-art"
            >
              {credential.imagePath ? (
                <Image
                  alt=""
                  className="credential-image"
                  fill
                  sizes="(max-width: 640px) 90vw, 30vw"
                  src={credential.imagePath}
                />
              ) : (
                <>
                  <span className="credential-art-mark">C</span>
                  <span className="credential-art-index">0{index + 1}</span>
                  <span className="credential-art-hint">
                    {messages.credentials.previewPlaceholder}
                  </span>
                </>
              )}
            </span>
            <span className="credential-card-copy">
              <span className="credential-card-category">
                {getCategoryLabel(credential.category)}
              </span>
              <strong>{credential.title}</strong>
              <span>
                {credential.issuer} · {credential.date}
              </span>
            </span>
            <span aria-hidden="true" className="credential-card-arrow">
              ↗
            </span>
          </button>
        ))}
      </div>

      {selectedCredential && (
        <ModalDialog
          labelledBy="credential-modal-title"
          onClose={closeModal}
        >
          <div className="modal-topline">
            <p className="eyebrow">{messages.credentials.previewEyebrow}</p>
            <button
              aria-label={messages.credentials.close}
              className="modal-close"
              onClick={closeModal}
              type="button"
            >
              ×
            </button>
          </div>
          <div className="credential-modal-content">
            {selectedCredential.imagePath ? (
              <div className="credential-modal-art">
                <Image
                  alt={selectedCredential.title}
                  className="credential-modal-image"
                  fill
                  sizes="(max-width: 640px) 90vw, 45vw"
                  src={selectedCredential.imagePath}
                />
              </div>
            ) : (
              <div aria-hidden="true" className="credential-modal-art">
                <span className="credential-art-mark">C</span>
                <span className="credential-art-hint">
                  {messages.credentials.previewPlaceholder}
                </span>
              </div>
            )}
            <div className="credential-modal-copy">
              <p className="eyebrow">
                {getCategoryLabel(selectedCredential.category)}
              </p>
              <h2 id="credential-modal-title">
                {selectedCredential.title}
              </h2>
              <p className="credential-issuer">
                {selectedCredential.issuer} · {selectedCredential.date}
              </p>
              <p>{selectedCredential.description}</p>
              <p className="credential-edit-note">
                {messages.credentials.editNote}
              </p>
            </div>
          </div>
        </ModalDialog>
      )}
    </section>
  );
}
