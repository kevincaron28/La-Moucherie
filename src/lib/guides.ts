// General fly-fishing guides, written in both languages.
//
// Plain general knowledge about technique and gear: no prices, no stock, no
// regulations quoted from memory (the text points to the official rules
// instead). Same `{ fr, en }` pairing as insect-articles.ts, so both languages
// of a paragraph stay side by side.

import type { Bilingual } from "@/lib/insect-articles";

export type GuideSection = { heading: Bilingual; paragraphs: Bilingual[] };

export type Guide = {
  slug: string;
  title: Bilingual;
  metaDescription: Bilingual;
  intro: Bilingual;
  sections: GuideSection[];
};

export const GUIDES: Guide[] = [
  {
    slug: "three-families-of-flies",
    title: {
      fr: "Mouches sèches, nymphes et streamers : comprendre les trois grandes familles",
      en: "Dry flies, nymphs and streamers: the three main families explained",
    },
    metaDescription: {
      fr: "Ce que chaque famille de mouches imite, quand l'utiliser et comment la pêcher. Un guide simple pour choisir la bonne mouche au bord de l'eau.",
      en: "What each family of flies imitates, when to use it and how to fish it. A simple guide to picking the right fly at the water's edge.",
    },
    intro: {
      fr: "Devant une boîte de mouches, le choix peut sembler sans fin. En réalité, presque toutes les mouches se rangent dans trois familles, et savoir à quoi sert chacune règle déjà la moitié de la question. Ce guide explique ce que chaque famille imite, dans quelles conditions elle brille et comment on la présente au poisson.",
      en: "Faced with a box of flies, the choice can feel endless. In practice almost every fly belongs to one of three families, and knowing what each one is for settles half the question. This guide explains what each family imitates, when it works best and how it is presented to the fish.",
    },
    sections: [
      {
        heading: { fr: "Les mouches sèches : la surface", en: "Dry flies: the surface" },
        paragraphs: [
          {
            fr: "Une mouche sèche flotte. Elle imite un insecte adulte posé sur l'eau : une éphémère qui vient d'éclore, un trichoptère qui pond, ou une fourmi tombée d'une branche. C'est la famille la plus spectaculaire, parce qu'on voit le poisson monter et prendre la mouche en surface.",
            en: "A dry fly floats. It imitates an adult insect resting on the water: a mayfly that has just hatched, a caddis laying eggs, or an ant that fell from a branch. It is the most spectacular family, because you see the fish rise and take the fly on the surface.",
          },
          {
            fr: "Elle fonctionne surtout quand des poissons montent visiblement ou quand une éclosion est en cours. Quand rien ne bouge en surface, une sèche seule est rarement le meilleur choix, car la plus grande partie de ce que mange un poisson se trouve sous l'eau.",
            en: "It works best when fish are visibly rising or a hatch is under way. When nothing is moving on the surface, a dry fly on its own is rarely the best choice, because most of what a fish eats is found underwater.",
          },
          {
            fr: "On la présente en dérive naturelle : elle doit avancer au même rythme que le courant, sans que la ligne ne la tire ni ne la retienne.",
            en: "It is presented as a natural drift: it must travel at the same speed as the current, without the line dragging it or holding it back.",
          },
        ],
      },
      {
        heading: { fr: "Les nymphes : sous la surface", en: "Nymphs: below the surface" },
        paragraphs: [
          {
            fr: "Une nymphe coule. Elle imite les formes immatures des insectes aquatiques, la larve ou la nymphe qui vit au fond ou qui monte vers la surface avant l'éclosion. Ces stades passent des mois dans l'eau, ce qui en fait la nourriture la plus constante pour les truites.",
            en: "A nymph sinks. It imitates the immature stages of aquatic insects, the larva or nymph that lives on the bottom or rises toward the surface before the hatch. These stages spend months in the water, which makes them the most constant food source for trout.",
          },
          {
            fr: "Les nymphes sont souvent plus productives que les sèches, mais elles demandent plus d'attention : on ne voit pas la touche, on la devine à un petit arrêt ou à un mouvement du bout de ligne ou de l'indicateur. Il faut aussi que la mouche descende à la bonne profondeur, près du fond, là où les poissons se tiennent en courant.",
            en: "Nymphs are often more productive than dry flies, but they ask for more attention: you do not see the take, you sense it from a small pause or a twitch of the line tip or the indicator. The fly also has to get down to the right depth, close to the bottom, where fish hold in current.",
          },
          {
            fr: "On les pêche elles aussi en dérive, mais sous la surface, avec assez de poids ou de lest pour que la mouche suive le fond sans s'y accrocher.",
            en: "They are also fished on a drift, but beneath the surface, with enough weight for the fly to follow the bottom without snagging it.",
          },
        ],
      },
      {
        heading: { fr: "Les streamers : les proies qui bougent", en: "Streamers: prey that moves" },
        paragraphs: [
          {
            fr: "Un streamer imite un petit poisson, une sangsue ou une écrevisse : une proie plus grosse, qui nage. Il est conçu pour être animé, tiré par petits coups, balancé en travers du courant ou ramené en pauses et en accélérations.",
            en: "A streamer imitates a small fish, a leech or a crayfish: a larger prey item that swims. It is designed to be animated, stripped in short pulls, swung across the current or retrieved with pauses and bursts.",
          },
          {
            fr: "C'est la famille des gros poissons et des poissons de proie. Elle sert à la truite brune ou à l'omble en eau trouble ou haute, mais aussi au brochet, à l'achigan et au doré, qui chassent par la vue et par les vibrations. Un streamer attire autant par son mouvement que par sa forme.",
            en: "This is the family for big fish and predators. It serves for brown trout or brook trout in murky or high water, but also for pike, bass and walleye, which hunt by sight and by vibration. A streamer attracts as much through its movement as through its shape.",
          },
        ],
      },
      {
        heading: { fr: "Comment choisir au bord de l'eau", en: "How to choose at the water" },
        paragraphs: [
          {
            fr: "Commencez par observer. Si des poissons montent, essayez une sèche qui ressemble aux insectes que vous voyez. Si l'eau semble vide, descendez avec une nymphe. Si l'eau est haute, colorée, ou si vous visez un gros poisson ou un prédateur, passez au streamer.",
            en: "Start by watching. If fish are rising, try a dry fly that resembles the insects you can see. If the water looks empty, go down with a nymph. If the water is high or stained, or you are after a big fish or a predator, switch to a streamer.",
          },
          {
            fr: "Changez une chose à la fois : la taille, la couleur, la profondeur ou la vitesse de la mouche. Et gardez en tête qu'une bonne présentation compte souvent plus que le modèle exact.",
            en: "Change one thing at a time: the size, the colour, the depth or the speed of the fly. And keep in mind that a good presentation often matters more than the exact pattern.",
          },
        ],
      },
    ],
  },
  {
    slug: "dry-fly-dead-drift",
    title: {
      fr: "La dérive naturelle : l'art de présenter une mouche sèche",
      en: "The dead drift: the art of presenting a dry fly",
    },
    metaDescription: {
      fr: "Pourquoi la dérive naturelle est la base de la pêche à la sèche, comment éviter le drag et comment lire le courant pour placer son lancer.",
      en: "Why the dead drift is the foundation of dry-fly fishing, how to avoid drag and how to read the current to place your cast.",
    },
    intro: {
      fr: "On pense souvent que la réussite à la mouche sèche tient au modèle choisi. En pratique, ce qui sépare les lancers qui donnent des touches de ceux qui n'en donnent pas, c'est la dérive : la mouche doit avancer exactement comme un vrai insecte emporté par l'eau. Voici comment y arriver.",
      en: "People often think success with a dry fly comes down to the pattern. In practice, what separates the casts that get takes from the ones that do not is the drift: the fly has to travel exactly like a real insect carried by the water. Here is how to get there.",
    },
    sections: [
      {
        heading: { fr: "Qu'est-ce que le drag ?", en: "What is drag?" },
        paragraphs: [
          {
            fr: "Le drag, c'est le mouvement non naturel d'une mouche causé par la ligne. L'eau ne coule pas à la même vitesse partout : le courant du milieu est souvent plus rapide que celui près d'une roche ou d'une berge. Si votre ligne repose sur deux vitesses différentes, elle tire la mouche de côté ou la fait glisser en V à la surface.",
            en: "Drag is the unnatural movement of a fly caused by the line. Water does not flow at the same speed everywhere: the current in the middle is often faster than the water beside a rock or a bank. If your line lies across two different speeds, it pulls the fly sideways or makes it skate in a V across the surface.",
          },
          {
            fr: "Les poissons qui se nourrissent en surface remarquent presque toujours ce mouvement. Une mouche qui file à contre-courant est un insecte qui ne se comporte pas comme un insecte.",
            en: "Fish feeding on the surface almost always notice that movement. A fly skating against the current is an insect that does not behave like an insect.",
          },
        ],
      },
      {
        heading: { fr: "Placer le lancer", en: "Placing the cast" },
        paragraphs: [
          {
            fr: "Lancer en amont, ou en amont et en travers, vous donne une dérive plus longue parce que la mouche arrive vers vous au même rythme que le courant, et que le poisson ne voit pas la ligne en premier. Plus vous êtes en amont du poisson, moins la ligne pose de problèmes, mais plus la touche devient difficile à ferrer, car il y a du mou à reprendre.",
            en: "Casting upstream, or up and across, gives you a longer drift because the fly comes toward you at the speed of the current and the fish does not see the line first. The further upstream of the fish you are, the fewer line problems you have, but the harder the take is to set, because there is slack to take up.",
          },
          {
            fr: "Visez un peu au-dessus de l'endroit où vous croyez que le poisson se tient, pour que la mouche ait le temps de se stabiliser avant de passer devant lui.",
            en: "Aim a little above where you think the fish is holding, so the fly has time to settle before it passes in front of him.",
          },
        ],
      },
      {
        heading: { fr: "Gérer le mou et corriger la ligne", en: "Managing slack and mending line" },
        paragraphs: [
          {
            fr: "Le mou volontaire est votre allié : un peu de ligne en zigzag sur l'eau laisse la mouche dériver avant que le courant ne tende la ligne. Un lancer en serpentin, où l'on remue légèrement la canne de gauche à droite à la fin du lancer, crée ce mou.",
            en: "Deliberate slack is your friend: a little line in S-curves on the water lets the fly drift before the current tightens the line. A wiggle cast, where you shake the rod tip gently from side to side at the end of the cast, creates that slack.",
          },
          {
            fr: "Quand le courant commence à entraîner la ligne, on fait un mend : un mouvement de canne qui soulève la ligne et la repose en amont de la mouche, sans toucher à celle-ci. On peut en faire plusieurs pendant une même dérive.",
            en: "When the current starts to carry the line away, you make a mend: a rod movement that lifts the line and lays it back upstream of the fly, without moving the fly. You can make several during one drift.",
          },
        ],
      },
      {
        heading: { fr: "Observer, puis ferrer", en: "Watch, then set the hook" },
        paragraphs: [
          {
            fr: "Gardez les yeux sur la mouche, ou sur l'endroit où elle devrait être si elle est trop petite pour la voir. Quand le poisson monte, attendez une fraction de seconde, le temps qu'il referme la bouche, puis levez la canne d'un geste court. Un ferrage brusque casse plus de pointes qu'il ne pique de poissons.",
            en: "Keep your eyes on the fly, or on the spot where it should be if it is too small to see. When the fish rises, wait a fraction of a second, long enough for him to close his mouth, then lift the rod in a short motion. A hard strike breaks more tippets than it hooks fish.",
          },
          {
            fr: "Si le poisson refuse la mouche à répétition, ce n'est pas toujours le modèle : changez d'abord l'angle de lancer pour obtenir une dérive plus propre, puis seulement la taille ou la couleur.",
            en: "If a fish keeps refusing the fly, it is not always the pattern: change the angle of your cast first to get a cleaner drift, and only then the size or the colour.",
          },
        ],
      },
    ],
  },
  {
    slug: "leaders-and-tippet",
    title: {
      fr: "Bas de ligne et pointe : comprendre les diamètres et bien les choisir",
      en: "Leaders and tippet: understanding diameters and choosing well",
    },
    metaDescription: {
      fr: "Le bas de ligne, la pointe, l'échelle des X et la règle du quatre : tout ce qu'il faut savoir pour relier sa mouche à sa ligne sans la saboter.",
      en: "The leader, the tippet, the X scale and the rule of four: everything you need to connect your fly to your line without spoiling it.",
    },
    intro: {
      fr: "Entre la ligne à mouche, épaisse et visible, et la mouche, fine et légère, il y a le bas de ligne. C'est une pièce modeste, mais elle décide de la façon dont la mouche se pose, dont elle dérive et du degré de méfiance du poisson. Ce guide explique le vocabulaire et les règles de base.",
      en: "Between the fly line, thick and visible, and the fly, fine and light, sits the leader. It is a modest piece of gear, but it decides how the fly lands, how it drifts and how wary the fish become. This guide explains the vocabulary and the basic rules.",
    },
    sections: [
      {
        heading: { fr: "Bas de ligne et pointe", en: "Leader and tippet" },
        paragraphs: [
          {
            fr: "Le bas de ligne (leader) est un fil effilé : épais du côté de la ligne à mouche, il s'amincit progressivement vers la mouche. Cet effilage transmet l'énergie du lancer et fait retourner la mouche en douceur. La pointe (tippet) est le fil fin que l'on ajoute au bout du bas de ligne et auquel on noue la mouche.",
            en: "The leader is a tapered length of line: thick at the fly-line end, it thins gradually toward the fly. That taper carries the energy of the cast and turns the fly over gently. The tippet is the fine line added to the end of the leader and the one the fly is tied to.",
          },
          {
            fr: "À chaque changement de mouche, on use un peu de pointe. Comme on la renouvelle, la longueur du bas de ligne reste la même plus longtemps, et le diamètre à l'extrémité aussi : c'est pour cela qu'on a toujours une bobine de pointe sur soi.",
            en: "Each time you change flies you use up a little tippet. Because you replace it, the leader keeps its length and its end diameter for longer: that is why you always carry a spool of tippet.",
          },
        ],
      },
      {
        heading: { fr: "L'échelle des X", en: "The X scale" },
        paragraphs: [
          {
            fr: "Le diamètre du fil se désigne par un chiffre suivi de X : 3X, 4X, 5X et ainsi de suite. Plus le chiffre est grand, plus le fil est fin. Un 0X est épais et robuste, un 7X est un cheveu qui ne convient qu'aux toutes petites mouches. Les fabricants indiquent aussi le diamètre en fractions de millimètre sur l'étiquette, ce qui permet de comparer entre marques.",
            en: "Line diameter is described by a number followed by X: 3X, 4X, 5X and so on. The bigger the number, the finer the line. A 0X is thick and strong, a 7X is hair-thin and suited only to very small flies. Manufacturers also print the diameter in fractions of a millimetre on the label, which lets you compare between brands.",
          },
        ],
      },
      {
        heading: { fr: "La règle du quatre", en: "The rule of four" },
        paragraphs: [
          {
            fr: "Un repère simple pour associer la pointe à la mouche : divisez la taille de l'hameçon par quatre, et vous obtenez le X à utiliser. Une mouche en taille 12 se noue sur du 3X, une taille 16 sur du 4X, une taille 20 sur du 5X. Ce n'est pas une loi, seulement un point de départ : les gros streamers demandent bien plus gros, par exemple.",
            en: "A simple guide for matching tippet to fly: divide the hook size by four and you get the X to use. A size 12 fly goes on 3X, a size 16 on 4X, a size 20 on 5X. It is not a law, only a starting point: big streamers, for example, call for much heavier line.",
          },
          {
            fr: "Une pointe trop grosse empêche la mouche de dériver librement et se voit davantage. Une pointe trop fine casse sur les poissons qui se débattent, surtout dans les herbiers ou près des obstacles.",
            en: "Tippet that is too heavy keeps the fly from drifting freely and is easier to see. Tippet that is too fine breaks on fighting fish, especially in weeds or near obstacles.",
          },
        ],
      },
      {
        heading: { fr: "Nylon ou fluorocarbone", en: "Nylon or fluorocarbon" },
        paragraphs: [
          {
            fr: "Le nylon est souple, flotte légèrement et s'étire un peu : il convient bien aux mouches sèches. Le fluorocarbone est plus dense, coule et résiste mieux à l'abrasion : on l'apprécie pour les nymphes et les streamers. Il est aussi plus raide, et exige de bien serrer ses nœuds en les humidifiant.",
            en: "Nylon is supple, floats slightly and stretches a little: it suits dry flies well. Fluorocarbon is denser, sinks and resists abrasion better: it is appreciated for nymphs and streamers. It is also stiffer and calls for well-tightened knots, moistened before cinching.",
          },
          {
            fr: "Quel que soit le matériau, vérifiez régulièrement les derniers dix centimètres au toucher : un fil marqué ou qui frise doit être recoupé.",
            en: "Whatever the material, regularly check the last ten centimetres by touch: line that is nicked or curls should be cut back.",
          },
        ],
      },
    ],
  },
  {
    slug: "catch-and-release",
    title: {
      fr: "Remise à l'eau : les gestes qui aident le poisson à survivre",
      en: "Catch and release: the habits that help fish survive",
    },
    metaDescription: {
      fr: "Hameçons sans ardillon, mains mouillées, poisson dans l'eau : des gestes simples pour relâcher un poisson en bonne santé. Rappel de consulter la réglementation.",
      en: "Barbless hooks, wet hands, fish kept in the water: simple habits for releasing a fish in good health. A reminder to check the regulations.",
    },
    intro: {
      fr: "Relâcher un poisson ne suffit pas à ce qu'il survive : la façon de le combattre, de le manipuler et de le remettre à l'eau compte tout autant. Voici des gestes simples, reconnus parmi les pêcheurs à la mouche, qui réduisent le stress et les blessures.",
      en: "Letting a fish go does not guarantee it will survive: how you play it, handle it and return it to the water matters just as much. Here are simple habits, widely followed among fly anglers, that reduce stress and injury.",
    },
    sections: [
      {
        heading: { fr: "Avant même la touche", en: "Before the take" },
        paragraphs: [
          {
            fr: "Un hameçon sans ardillon, ou dont on a écrasé l'ardillon avec une pince, entre et sort plus facilement et abîme moins le poisson. Il faut seulement garder la ligne tendue pendant le combat. Vérifiez par ailleurs que votre pointe est assez solide pour mener le poisson sans le fatiguer inutilement.",
            en: "A barbless hook, or one whose barb has been pinched down with pliers, goes in and comes out more easily and injures the fish less. You only need to keep the line tight during the fight. Also check that your tippet is strong enough to bring the fish in without exhausting it needlessly.",
          },
        ],
      },
      {
        heading: { fr: "Un combat court", en: "A short fight" },
        paragraphs: [
          {
            fr: "Plus un poisson lutte, plus il accumule d'acide lactique et plus il lui faut du temps pour se rétablir. Ne prolongez pas le combat : appliquez une pression ferme, guidez-le vers vous et utilisez une épuisette adaptée, de préférence à mailles souples en caoutchouc ou sans nœuds, qui abîme moins les nageoires et le mucus.",
            en: "The longer a fish struggles, the more lactic acid it builds up and the longer it needs to recover. Do not prolong the fight: apply firm pressure, guide it toward you and use a suitable net, preferably a soft rubber or knotless mesh that damages fins and slime coat less.",
          },
          {
            fr: "En eau chaude, les poissons ont moins d'oxygène disponible et récupèrent plus mal. Pêchez tôt le matin ou renoncez à pêcher les truites quand l'eau est trop chaude : c'est le meilleur geste de conservation.",
            en: "In warm water, fish have less oxygen available and recover poorly. Fish early in the morning, or give up on trout when the water is too warm: it is the best conservation habit there is.",
          },
        ],
      },
      {
        heading: { fr: "La manipulation", en: "Handling" },
        paragraphs: [
          {
            fr: "Mouillez vos mains avant de toucher un poisson, car une peau sèche enlève le mucus protecteur. Laissez-le dans l'eau le plus possible, et si vous voulez une photo, préparez-la d'avance : le poisson reste dans l'eau, sans être soulevé plus de quelques secondes, jamais tenu par les branchies ni serré contre la poitrine.",
            en: "Wet your hands before touching a fish, because dry skin strips the protective slime. Keep it in the water as much as possible, and if you want a photo, get it ready in advance: the fish stays in the water, lifted for no more than a few seconds, never held by the gills or squeezed against the chest.",
          },
          {
            fr: "Retirez l'hameçon avec une pince, doucement. Si l'hameçon est trop profond, il vaut généralement mieux couper la pointe au ras de la bouche que de forcer.",
            en: "Remove the hook gently with forceps. If the hook is too deep, it is generally better to cut the tippet close to the mouth than to force it.",
          },
        ],
      },
      {
        heading: { fr: "Le relâcher", en: "The release" },
        paragraphs: [
          {
            fr: "Tenez le poisson face au courant, sans le serrer, jusqu'à ce qu'il se remette à respirer et qu'il s'éloigne de lui-même. Ne le propulsez pas en avant : cela ne fait qu'entrer de l'eau à l'envers dans ses branchies.",
            en: "Hold the fish facing the current, without squeezing, until it starts breathing again and swims off by itself. Do not push it back and forth: that only forces water through the gills the wrong way.",
          },
          {
            fr: "Enfin, les règles de pêche changent selon les espèces, les plans d'eau et les saisons, et certaines espèces ne se relâchent pas ou ont des limites de taille. Consultez toujours la réglementation officielle en vigueur avant de partir.",
            en: "Finally, fishing rules vary by species, body of water and season, and some species may not be released or have size limits. Always check the official regulations in force before you head out.",
          },
        ],
      },
    ],
  },
];

export function guideFor(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
