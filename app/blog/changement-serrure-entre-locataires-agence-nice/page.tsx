import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBlock from "@/components/CtaBlock";
import JsonLd from "@/components/JsonLd";
import ArticleByline from "@/components/ArticleByline";
import ArticleLayout from "@/components/ArticleLayout";
import ArticleSectionHeading from "@/components/ArticleSectionHeading";
import AuthorBox from "@/components/AuthorBox";
import ArticleNav from "@/components/ArticleNav";
import FaqAccordion from "@/components/FaqAccordion";
import TrustBadges from "@/components/TrustBadges";
import { business } from "@/lib/business";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/metadata";
import { blogPostByHref } from "@/lib/blogPosts";

const HREF = "/blog/changement-serrure-entre-locataires-agence-nice/";
const TITLE = "Changement de serrure entre locataires : le guide des agences";
const H1 = "Changement de serrure entre deux locataires à Nice : ce que les agences doivent prévoir";
const DESCRIPTION =
  "Entre deux locataires à Nice : quand changer le cylindre, combien de clés remettre, que prévoir le jour de l'entrée et pour plusieurs logements.";

export const metadata: Metadata = buildMetadata({
  path: HREF,
  title: TITLE,
  description: DESCRIPTION,
  article: { author: business.firstName, readingTime: "5 min" },
  image: blogPostByHref(HREF)?.image,
});

const toc = [
  { id: "pourquoi", label: "Pourquoi changer le cylindre entre deux locataires" },
  { id: "prevoir", label: "Ce qu'une agence doit prévoir" },
  { id: "plusieurs-logements", label: "Plusieurs logements à gérer" },
  { id: "haute-securite", label: "Le cas du cylindre haute sécurité" },
  { id: "faq", label: "Questions fréquentes" },
];

const faqItems = [
  {
    question: "Faut-il changer la serrure à chaque nouveau locataire ?",
    answer:
      "Ce n'est pas une obligation stricte. Je le conseille dès qu'un doute existe sur les clés : un jeu non rendu, une carte manquante, un double possible. Avec un cylindre à clés protégées, si toutes les clés et la carte sont revenues, compter les clés à l'état des lieux de sortie peut suffire.",
  },
  {
    question: "Qui paie le changement de cylindre entre deux locataires ?",
    answer:
      "En général le propriétaire, car il s'agit de remettre le logement en état entre deux baux. La cause précise du changement reste déterminante : une perte de clés pendant la location, par exemple, ne se traite pas de la même façon.",
  },
  {
    question: "Combien de temps dure l'intervention ?",
    answer:
      "Moins d'une heure pour un changement de cylindre, essais de fermeture compris. En urgence, j'arrive en 30 minutes partout à Nice.",
  },
];

const linkClass = "text-steel underline";
const pClass = "text-slate leading-relaxed";
const ulClass = "list-disc pl-5 flex flex-col gap-2.5 text-slate leading-relaxed";

export default function ChangementSerrureEntreLocatairesAgencePage() {
  const post = blogPostByHref(HREF)!;
  return (
    <article>
      <JsonLd
        data={blogPostingSchema({
          headline: H1,
          description: DESCRIPTION,
          url: `${business.domain}${HREF}`,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          image: post.image,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: business.domain },
          { name: "Blog", url: `${business.domain}/blog/` },
          { name: "Changement de serrure entre deux locataires", url: `${business.domain}${HREF}` },
        ])}
      />
      <JsonLd data={faqSchema(faqItems)} />

      <section className="bg-white border-b border-navy/10">
        <div className="mx-auto max-w-3xl px-4 py-10">
          <Breadcrumbs
            items={[
              { name: "Accueil", href: "/" },
              { name: "Blog", href: "/blog/" },
              { name: "Changement de serrure entre deux locataires", href: HREF },
            ]}
          />
          <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${post.tagClass}`}>
            {post.category}
          </span>

          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-navy">{H1}</h1>
          <ArticleByline readingMinutes={post.readingMinutes} updatedLabel="Publié le 3 décembre 2026" />
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4">
          <ArticleLayout toc={toc}>
            <p className={pClass}>
              Entre deux locataires, changez le cylindre dès que vous ne pouvez pas être sûr que toutes les clés sont
              revenues : un jeu non rendu, un double fait par l&apos;ancien occupant, une carte de cylindre introuvable.
              Le bon moment, c&apos;est entre l&apos;état des lieux de sortie et l&apos;arrivée du nouveau locataire,
              pour qu&apos;il reçoive des clés que personne d&apos;autre n&apos;a eues. Voici ce que je conseille aux
              agences de prévoir, pour un logement comme pour tout un parc.
            </p>

            <div className="relative aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
                priority
              />
            </div>

            <div>
              <ArticleSectionHeading number={1} id="pourquoi">
                Pourquoi changer le cylindre entre deux locataires
              </ArticleSectionHeading>
              <p className={pClass}>
                À la sortie, l&apos;agence récupère les clés que le locataire rend. Elle ne sait pas s&apos;il en a fait
                faire un double, ni si un ancien colocataire ou un proche en garde une. Une clé plate classique se fait
                reproduire sans aucun justificatif. Changer le cylindre remet les compteurs à zéro : le nouveau
                locataire reçoit des clés neuves, et la serrure reste en place.
              </p>
              <p className={`${pClass} mt-3`}>
                Pour savoir qui prend en charge ce changement, la règle générale dépend de sa cause : je la détaille
                dans mon article sur{" "}
                <Link href="/blog/qui-paie-changement-serrure-location-nice/" className={linkClass}>
                  qui paie le changement de serrure en location
                </Link>
                .
              </p>
            </div>

            <div>
              <ArticleSectionHeading number={2} id="prevoir">
                Ce qu&apos;une agence doit prévoir
              </ArticleSectionHeading>
              <ul className={ulClass}>
                <li>
                  <strong className="text-navy">Les clés rendues</strong> : comptez-les à l&apos;état des lieux de
                  sortie et notez leur nombre. S&apos;il en manque une, ou si la carte fournie avec le cylindre
                  n&apos;est pas rendue, le plus simple est de changer le cylindre.
                </li>
                <li>
                  <strong className="text-navy">Les clés à remettre</strong> : le cylindre standard que je pose est
                  livré avec 5 clés. Décidez à l&apos;avance combien l&apos;agence en garde et combien partent au
                  nouveau locataire, pour que le compte soit clair dès l&apos;entrée.
                </li>
                <li>
                  <strong className="text-navy">Changer ou garder le cylindre</strong> : si toutes les clés et la
                  carte sont revenues, garder le cylindre peut suffire. Sinon, je fais le{" "}
                  <Link href="/changement-serrure-nice/" className={linkClass}>
                    changement de cylindre
                  </Link>{" "}
                  sans toucher à la porte ni à la serrure, en moins d&apos;une heure. Si la serrure est d&apos;une autre
                  marque, je pose un cylindre adaptable. Si elle est abîmée ou trop ancienne, je vous dis à partir
                  d&apos;une photo si un changement complet est plus adapté.
                </li>
                <li>
                  <strong className="text-navy">La porte claquée à l&apos;état des lieux</strong> : il arrive que la
                  porte se referme pendant la visite, les clés restées à l&apos;intérieur. Une porte simplement
                  claquée, sans tour de clé, s&apos;ouvre sans dégât, avec une feuille souple glissée entre la porte
                  et le cadre.
                </li>
                <li>
                  <strong className="text-navy">L&apos;urgence le jour de l&apos;entrée</strong> : un jeu de clés
                  manque le matin, le nouveau locataire arrive l&apos;après-midi. Je suis joignable 24h/24 et 7j/7,
                  j&apos;arrive en 30 minutes partout à Nice et j&apos;ai les cylindres en stock. Le prix vous est
                  annoncé au téléphone, et c&apos;est ce prix-là qui est facturé. Une photo du cylindre envoyée par
                  WhatsApp ou par SMS me suffit souvent pour vous l&apos;annoncer avant de me déplacer.
                </li>
                <li>
                  <strong className="text-navy">Un cylindre débrayable</strong> : il s&apos;ouvre de l&apos;extérieur
                  même si une clé est restée engagée à l&apos;intérieur. Sans cette fonction, le cylindre reste bloqué
                  tant que la clé intérieure n&apos;est pas retirée. Pour un logement en location, j&apos;évite de poser
                  un cylindre qui ne l&apos;a pas.
                </li>
              </ul>
            </div>

            <div>
              <ArticleSectionHeading number={3} id="plusieurs-logements">
                Plusieurs logements à gérer
              </ArticleSectionHeading>
              <p className={pClass}>
                Quand vous gérez un parc, le plus utile est d&apos;avoir un seul interlocuteur. C&apos;est moi qui
                décroche et moi qui viens, sans sous-traitant. Pour les changements prévus, comme plusieurs départs
                la même semaine, on fixe ensemble un rendez-vous et je passe d&apos;un logement à l&apos;autre. Pour
                chaque logement :
              </p>
              <ul className={`${ulClass} mt-3`}>
                <li>les clés neuves sont remises à l&apos;agence, ou à la personne que vous m&apos;indiquez ;</li>
                <li>
                  une facture détaillée part au nom que vous m&apos;indiquez, avec l&apos;adresse du logement ;
                </li>
                <li>
                  si personne n&apos;est sur place, je vous envoie sur demande une courte vidéo avant/après par
                  WhatsApp ou par e-mail.
                </li>
              </ul>
              <p className={`${pClass} mt-3`}>
                Vous avez déjà un serrurier habituel ? Vous pouvez aussi m&apos;appeler seulement en secours, le jour
                où il ne répond pas.
              </p>
              <p className={`${pClass} mt-3`}>
                Pour les logements loués à la nuit, j&apos;ai écrit un guide à part sur la{" "}
                <Link href="/blog/serrurier-conciergerie-location-courte-duree-nice/" className={linkClass}>
                  serrurerie en conciergerie et location courte durée
                </Link>
                .
              </p>
            </div>

            <div>
              <ArticleSectionHeading number={4} id="haute-securite">
                Le cas du cylindre haute sécurité
              </ArticleSectionHeading>
              <p className={pClass}>
                Un cylindre haute sécurité est livré avec une carte de propriété : sans elle, impossible de faire
                refaire une clé. Pour une agence, cela change deux choses. D&apos;abord, la carte doit être retrouvée
                à chaque départ : c&apos;est elle qui protège le logement contre les doubles. Ensuite, si la carte et
                toutes les clés sont là, le cylindre peut souvent rester en place. Si la carte a disparu, le
                changement est plus sûr.
              </p>
              <p className={`${pClass} mt-3`}>
                Pour un logement qui change souvent d&apos;occupant, je conseille ce type de cylindre dès la première
                pose. J&apos;explique les vraies différences entre un{" "}
                <Link href="/blog/cylindre-standard-ou-haute-securite-nice/" className={linkClass}>
                  cylindre standard et un cylindre haute sécurité
                </Link>{" "}
                dans un article dédié.
              </p>
            </div>

            <div>
              <ArticleSectionHeading number={5} id="faq">
                Questions fréquentes
              </ArticleSectionHeading>
              <FaqAccordion items={faqItems} />
            </div>

            <p className={pClass}>
              Vous gérez des logements à Nice ? Les conditions pour les agences se discutent au cas par cas, sans
              contrat à signer : tout est sur ma page{" "}
              <Link href="/agences-syndics-nice/" className={linkClass}>
                serrurier pour agences immobilières et syndics
              </Link>
              , et un appel suffit pour commencer.
            </p>

            <AuthorBox />
          </ArticleLayout>
        </div>
      </section>

      <section className="bg-white border-y border-navy/10">
        <div className="mx-auto max-w-3xl px-4 py-10">
          <div className="mb-6">
            <TrustBadges />
          </div>
          <CtaBlock title="Besoin d'un serrurier à Nice ?" />
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4">
          <ArticleNav currentHref={HREF} />
        </div>
      </section>
    </article>
  );
}
