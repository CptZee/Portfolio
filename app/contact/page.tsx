import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import { ContactForm } from "@/components/forms/contact-form";
import { pagesConfig } from "@/constants/Pages";

export const metadata: Metadata = {
    alternates: { canonical: "/contact" },
    title: pagesConfig.contact.metadata.title,
    description: pagesConfig.contact.metadata.description,
};

export default function ContactPage() {
    return (
        <PageContainer
            title={pagesConfig.contact.title}
            description={pagesConfig.contact.description}
        >
            <div className="flex flex-col lg:flex-row">
                <div className="flex-1">
                    <ContactForm />
                </div>
            </div>
        </PageContainer>
    );
}
