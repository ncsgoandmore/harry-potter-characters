export type House = "Gryffindor" | "Slytherin" | "Ravenclaw" | "Hufflepuff";

export interface Character {
  id: number;
  name: string;
  house: House;
  image: string;
  patronus: string | null;
  birthDate: string | null;
  actor: string;
  role: string;
  bio: string;
}

export const houses: Array<House | "All"> = ["All", "Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"];

export const characters: Character[] = [
  { id: 1, name: "Harry Potter", house: "Gryffindor", image: "/images/harry-potter.jpg", patronus: "Stag", birthDate: "31-07-1980", actor: "Daniel Radcliffe", role: "The Boy Who Lived", bio: "A young wizard whose courage and loyalty shaped the outcome of the wizarding war." },
  { id: 2, name: "Hermione Granger", house: "Gryffindor", image: "/images/hermione-granger.jpeg", patronus: "Otter", birthDate: "19-09-1979", actor: "Emma Watson", role: "Brilliant witch", bio: "An exceptional student whose quick mind, preparation and fierce friendship save the day more than once." },
  { id: 3, name: "Ron Weasley", house: "Gryffindor", image: "/images/ron-weasley.jpg", patronus: "Jack Russell terrier", birthDate: "01-03-1980", actor: "Rupert Grint", role: "Loyal friend", bio: "The youngest Weasley son brings humour, bravery and a remarkable talent for wizard chess." },
  { id: 4, name: "Draco Malfoy", house: "Slytherin", image: "/images/draco-malfoy.jpg", patronus: null, birthDate: "05-06-1980", actor: "Tom Felton", role: "Rival", bio: "A proud pure-blood student from an old wizarding family, whose path is tested by difficult choices." },
  { id: 5, name: "Luna Lovegood", house: "Ravenclaw", image: "/images/luna-lovegood.jpg", patronus: "Hare", birthDate: "13-02-1981", actor: "Evanna Lynch", role: "Free-spirited student", bio: "An open-minded and perceptive Ravenclaw who remains true to herself even in the darkest times." },
  { id: 6, name: "Neville Longbottom", house: "Gryffindor", image: "/images/neville-longbottom.jpg", patronus: "Non-corporeal", birthDate: "30-07-1980", actor: "Matthew Lewis", role: "Herbology enthusiast", bio: "A quiet student who grows into one of Gryffindor's most dependable and courageous defenders." },
  { id: 7, name: "Ginny Weasley", house: "Gryffindor", image: "/images/ginny-weasley.jpg", patronus: "Horse", birthDate: "11-08-1981", actor: "Bonnie Wright", role: "Determined witch", bio: "A spirited witch with a gift for Quidditch and a fearless presence in battle." },
  { id: 8, name: "Cho Chang", house: "Ravenclaw", image: "/images/cho-chang.jpg", patronus: "Swan", birthDate: "07-04-1979", actor: "Katie Leung", role: "Quidditch seeker", bio: "A talented Ravenclaw seeker and student whose warmth is tested by loss and conflict." },
  { id: 9, name: "Cedric Diggory", house: "Hufflepuff", image: "/images/cedric-diggory.png", patronus: null, birthDate: null, actor: "Robert Pattinson", role: "Triwizard champion", bio: "A fair, humble and gifted Hufflepuff who treats competition with generosity and respect." },
  { id: 10, name: "Severus Snape", house: "Slytherin", image: "/images/severus-snape.jpg", patronus: "Doe", birthDate: "09-01-1960", actor: "Alan Rickman", role: "Potions master", bio: "A demanding professor whose guarded loyalties conceal a complicated and lasting promise." },
  { id: 11, name: "Minerva McGonagall", house: "Gryffindor", image: "/images/minerva-mcgonagall.jpg", patronus: "Cat", birthDate: "04-10-1925", actor: "Dame Maggie Smith", role: "Head of Gryffindor", bio: "A firm but caring transfiguration teacher with a sharp mind and an unshakeable sense of duty." },
  { id: 12, name: "Rubeus Hagrid", house: "Gryffindor", image: "/images/rubeus-hagrid.png", patronus: null, birthDate: "06-12-1928", actor: "Robbie Coltrane", role: "Keeper of Keys", bio: "Hogwarts' gentle half-giant gamekeeper and Care of Magical Creatures professor with a big heart." },
  { id: 13, name: "Sirius Black", house: "Gryffindor", image: "/images/sirius-black.jpg", patronus: "Hare", birthDate: "03-11-1959", actor: "Gary Oldman", role: "Harry's godfather", bio: "A loyal and rebellious wizard who escapes Azkaban to protect the godson he loves." },
  { id: 14, name: "Remus Lupin", house: "Gryffindor", image: "/images/remus-lupin.jpg", patronus: "Wolf", birthDate: "10-03-1960", actor: "David Thewlis", role: "Defence teacher", bio: "A thoughtful and encouraging professor who teaches with patience and quiet bravery." },
  { id: 15, name: "Bellatrix Lestrange", house: "Slytherin", image: "/images/bellatrix-lestrange.jpg", patronus: null, birthDate: null, actor: "Helena Bonham Carter", role: "Death Eater", bio: "A formidable dark witch whose fierce devotion to Voldemort makes her one of his most dangerous followers." },
  { id: 16, name: "Lord Voldemort", house: "Slytherin", image: "/images/lord-voldemort.jpg", patronus: null, birthDate: "31-12-1926", actor: "Ralph Fiennes", role: "Dark wizard", bio: "A brilliant but ruthless wizard whose hunger for power and immortality threatens the wizarding world." },
  { id: 17, name: "Dolores Umbridge", house: "Slytherin", image: "/images/dolores-umbridge.jpg", patronus: "Persian cat", birthDate: null, actor: "Imelda Staunton", role: "Ministry official", bio: "A seemingly sweet Ministry official whose strict rules and neatly ordered office hide a cruel streak." },
  { id: 18, name: "Lucius Malfoy", house: "Slytherin", image: "/images/lucius-malfoy.jpg", patronus: null, birthDate: null, actor: "Jason Isaacs", role: "Influential aristocrat", bio: "A wealthy and calculating pure-blood wizard with considerable influence at the Ministry." },
];
