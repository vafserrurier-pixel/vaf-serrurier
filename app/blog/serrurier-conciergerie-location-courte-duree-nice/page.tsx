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

const HREF = "/blog/serrurier-conciergerie-location-courte-duree-nice/";
const TITLE = "Conciergerie à Nice : clés perdues et serrures entre séjours";
const H1 =
  "Conciergerie et location courte durée à Nice : clés perdues, serrures à changer entre deux séjours";
const DESCRIPTION =
  "Conciergerie ou location courte durée à Nice : porte claquée, clé cassée, assurance, serrure à changer entre deux séjours, et ce qu'il faut prévoir.";

export const metadata: Metadata = buildMetadata({
  path: HREF,
  title: TITLE,
  description: DESCRIPTION,
  article: { author: business.firstName, readingTime: "5 min" },
  image: blogPostByHref(HREF)?.image,
});

const toc = [
  { id: "cle-dans-la-serrure", label: "Porte claquée avec la clé dans la serrure : que faire ?" },
  { id: "cle-cassee", label: "Clé cassée dans la serrure : que faire quand on est locataire ?" },
  { id: "assurance", label: "Porte claquée : l'assurance habitation prend-elle en charge ?" },
  { id: "changer-entre-sejours", label: "Faut-il changer la serrure entre deux séjours ou deux locataires ?" },
  { id: "plusieurs-logements", label: "Que prévoir quand on gère plusieurs logements loués à la nuit ?" },
  { id: "faq", label: "Questions fréquentes" },
];

const faqItems = [
  {
    question: "Combien de temps met un serrurier pour arriver à Nice ?",
    answer: "En urgence, j'arrive en 30 minutes partout à Nice, de jour comme de nuit.",
  },
  {
    question: "Un serrurier peut-il venir la nuit ou le dimanche pour un voyageur bloqué dehors ?",
    answer:
      "Oui, j'interviens 24h/24 et 7j/7, y compris le dimanche et les jours fériés. Le prix est annoncé au téléphone avant que je me déplace, et c'est ce prix-là qui est facturé.",
  },
  {
    question: "Combien de clés prévoir pour un logement loué à la nuit ?",
    answer:
      "Le cylindre standard que je pose est livré avec 5 clés, et un cylindre haute sécurité avec un nombre qui dépend du modèle. L'essentiel est de savoir combien de clés existent et qui détient chacune, pour pouvoir les compter à chaque départ.",
  },
];

const linkClass = "text-steel underline";
const pClass = "text-slate leading-relaxed";
const ulClass = "list-disc pl-5 flex flex-col gap-2.5 text-slate leading-relaxed";

export default function SerrurierConciergerieLocationCourteDureePage() {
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
          { name: "Conciergerie et location courte durée", url: `${business.domain}${HREF}` },
        ])}
      />
      <JsonLd data={faqSchema(faqItems)} />

      <section className="bg-white border-b border-navy/10">
        <div className="mx-auto max-w-3xl px-4 py-10">
          <Breadcrumbs
            items={[
              { name: "Accueil", href: "/" },
              { name: "Blog", href: "/blog/" },
              { name: "Conciergerie et location courte durée", href: HREF },
            ]}
          />
          <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${post.tagClass}`}>
            {post.category}
          </span>

          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-navy">{H1}</h1>
          <ArticleByline readingMinutes={post.readingMinutes} updatedLabel="Publié le 11 décembre 2026" />
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4">
          <ArticleLayout toc={toc}>
            <p className={pClass}>
              Pour une conciergerie, l&apos;essentiel côté serrurerie tient en trois points : des cylindres
              débrayables, pour qu&apos;une clé oubliée à l&apos;intérieur n&apos;empêche pas d&apos;ouvrir ; un
              compte exact des clés à chaque départ ; et un serrurier joignable 24h/24 pour le voyageur bloqué dehors
              le soir. Voici les réponses aux questions que l&apos;on me pose le plus souvent.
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
              <ArticleSectionHeading number={1} id="cle-dans-la-serrure">
                Porte claquée avec la clé dans la serrure : que faire ?
              </ArticleSectionHeading>
              <p className={pClass}>
                Si la porte est simplement claquée, sans tour de clé, la clé restée à l&apos;intérieur ne change
                rien : elle s&apos;ouvre sans dégât, avec une feuille souple glissée entre la porte et le cadre. Ne
                forcez surtout pas la porte, vous risquez d&apos;abîmer la serrure.
              </p>
              <p className={`${pClass} mt-3`}>
                Si la porte a été fermée à clé et que la clé est restée engagée à l&apos;intérieur, tout dépend du
                cylindre. Un cylindre débrayable s&apos;ouvre quand même de l&apos;extérieur avec un double. Sans
                cette fonction, il reste bloqué tant que la clé intérieure n&apos;est pas retirée : même le double de
                la conciergerie ne tourne pas. Il faut alors percer le cylindre, jamais la porte, puis en poser un
                neuf avec des clés neuves. C&apos;est pour cela que, sur un logement loué, j&apos;évite de poser un
                cylindre qui n&apos;est pas débrayable.
              </p>
              <p className={`${pClass} mt-3`}>
                Avant d&apos;appeler, quelques vérifications simples peuvent vous éviter un déplacement : je les
                détaille dans mon article sur la{" "}
                <Link href="/blog/porte-qui-claque-serrurier-nice/" className={linkClass}>
                  porte qui claque
                </Link>
                .
              </p>
            </div>

            <div>
              <ArticleSectionHeading number={2} id="cle-cassee">
                Clé cassée dans la serrure : que faire quand on est locataire ?
              </ArticleSectionHeading>
              <p className={pClass}>
                Ne forcez pas et ne démontez rien. Si le morceau dépasse nettement du cylindre, une pince fine peut
                suffire. Sinon, prévenez tout de suite la conciergerie ou le propriétaire, qui fera venir un
                serrurier.
              </p>
              <p className={`${pClass} mt-3`}>
                Pour un voyageur, le bon réflexe est de prévenir plutôt que de bricoler : la colle ou la force
                risquent d&apos;abîmer la serrure. Après l&apos;extraction, je teste la clé : si elle rentre toujours, le
                cylindre reste en place, et je ne le remplace que si elle ne rentre plus. Tous les bons gestes sont
                dans mon article sur la{" "}
                <Link href="/blog/cle-cassee-serrure-que-faire-nice/" className={linkClass}>
                  clé cassée dans la serrure
                </Link>
                .
              </p>
            </div>

            <div>
              <ArticleSectionHeading number={3} id="assurance">
                Porte claquée : l&apos;assurance habitation prend-elle en charge ?
              </ArticleSectionHeading>
              <p className={pClass}>
                Cela dépend entièrement de votre contrat. Le plus sûr est de vérifier vos garanties directement avec
                votre assureur, de préférence avant d&apos;en avoir besoin.
              </p>
              <p className={`${pClass} mt-3`}>
                De mon côté, chaque intervention donne lieu à une facture détaillée, qui décrit ce qui a été fait et
                l&apos;adresse du logement. Méfiez-vous en revanche des formules qui promettent une prise en charge
                d&apos;office : j&apos;explique ce que vaut vraiment la mention{" "}
                <Link href="/blog/serrurier-agree-assurances-nice/" className={linkClass}>
                  « agréé toutes assurances »
                </Link>{" "}
                dans un article dédié.
              </p>
            </div>

            <div>
              <ArticleSectionHeading number={4} id="changer-entre-sejours">
                Faut-il changer la serrure entre deux séjours ou deux locataires ?
              </ArticleSectionHeading>
              <p className={pClass}>
                Entre deux séjours, pas systématiquement : avec un cylindre à clés protégées, compter les clés à
                chaque départ suffit. Le changement devient utile quand une clé n&apos;est pas rendue, qu&apos;elle
                est perdue, ou qu&apos;un double a pu être fait.
              </p>
              <p className={`${pClass} mt-3`}>
                Une clé plate classique se fait reproduire sans aucun justificatif. Une clé protégée, elle, ne se
                reproduit qu&apos;avec la carte fournie avec le cylindre : aucun double caché n&apos;est possible
                sans elle. Pour un logement qui change souvent d&apos;occupant, c&apos;est l&apos;équipement le plus
                utile.
              </p>
              <p className={`${pClass} mt-3`}>
                Quand un jeu n&apos;est pas rendu, je fais le{" "}
                <Link href="/changement-serrure-nice/" className={linkClass}>
                  remplacement du cylindre
                </Link>{" "}
                sans toucher à la serrure, en moins d&apos;une heure, et les clés neuves sont remises à la
                conciergerie. Si un voyageur a perdu ses clés, les questions à se poser sont dans mon article{" "}
                <Link href="/blog/cles-perdues-que-faire-nice/" className={linkClass}>
                  clés perdues : que faire
                </Link>
                . Pour les locations à l&apos;année, voyez ce que je conseille aux agences pour un{" "}
                <Link href="/blog/changement-serrure-entre-locataires-agence-nice/" className={linkClass}>
                  changement de serrure entre deux locataires
                </Link>
                .
              </p>
            </div>

            <div>
              <ArticleSectionHeading number={5} id="plusieurs-logements">
                Que prévoir quand on gère plusieurs logements loués à la nuit ?
              </ArticleSectionHeading>
              <p className={pClass}>
                Un seul serrurier à appeler, joignable 24h/24, et un suivi précis des clés de chaque logement. Le
                reste découle de ces deux points.
              </p>
              <ul className={`${ulClass} mt-3`}>
                <li>
                  <strong className="text-navy">Un seul interlocuteur</strong> : c&apos;est moi qui décroche et moi
                  qui viens, sans standard ni sous-traitant.
                </li>
                <li>
                  <strong className="text-navy">Les urgences du soir et du week-end</strong> : un voyageur enfermé
                  dehors, c&apos;est souvent le soir. Pour une{" "}
                  <Link href="/urgence-serrurier-nice/" className={linkClass}>
                    intervention en urgence
                  </Link>
                  , je suis joignable 24h/24 et 7j/7, et j&apos;arrive en 30 minutes partout à Nice. Le prix est
                  annoncé au téléphone avant de partir, et c&apos;est ce prix-là qui est facturé.
                </li>
                <li>
                  <strong className="text-navy">L&apos;accès au logement</strong> : donnez-moi l&apos;adresse exacte
                  et, si vous pouvez, envoyez une photo de la serrure par WhatsApp ou par SMS. Je vous annonce le prix
                  avant de me déplacer.
                </li>
                <li>
                  <strong className="text-navy">Le suivi à distance</strong> : quand personne n&apos;est sur place,
                  je vous envoie sur demande une courte vidéo avant/après, avec une facture détaillée au nom que vous
                  m&apos;indiquez.
                </li>
                <li>
                  <strong className="text-navy">Les clés</strong> : notez combien de clés existent pour chaque
                  logement et qui les détient, pour pouvoir les compter à chaque départ.
                </li>
              </ul>
            </div>

            <div>
              <ArticleSectionHeading number={6} id="faq">
                Questions fréquentes
              </ArticleSectionHeading>
              <FaqAccordion items={faqItems} />
            </div>

            <p className={pClass}>
              Vous gérez une conciergerie ou des locations courte durée à Nice ? Il n&apos;y a pas de contrat à
              signer, et les conditions se discutent au cas par cas : tout est sur ma page{" "}
              <Link href="/agences-syndics-nice/" className={linkClass}>
                serrurier pour conciergeries, agences et syndics
              </Link>
              .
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
