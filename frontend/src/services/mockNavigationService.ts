import type { ResearchStation } from "../types";

export const MOCK_STATIONS: ResearchStation[] = [
  {
    id: "sta-rothera",
    name: "Rothera Research Station",
    country: "UK",
    coordinates: "67°34′S 68°08′W",
    x: 360,
    y: 550,
    type: "PERMANENT",
  },
  {
    id: "sta-palmer",
    name: "Palmer Station",
    country: "USA",
    coordinates: "64°46′S 64°03′W",
    x: 395,
    y: 280,
    type: "PERMANENT",
  },
  {
    id: "sta-vernadsky",
    name: "Vernadsky Station",
    country: "Ukraine",
    coordinates: "65°15′S 64°16′W",
    x: 385,
    y: 340,
    type: "PERMANENT",
  },
  {
    id: "sta-esperanza",
    name: "Esperanza Base",
    country: "Argentina",
    coordinates: "63°24′S 57°00′W",
    x: 520,
    y: 110,
    type: "PERMANENT",
  },
  {
    id: "sta-ohiggins",
    name: "General Bernardo O'Higgins",
    country: "Chile",
    coordinates: "63°19′S 57°54′W",
    x: 480,
    y: 95,
    type: "PERMANENT",
  },
  {
    id: "sta-bharati",
    name: "Bharati Station",
    country: "India",
    coordinates: "69°24′S 76°11′E (East Sector)",
    x: 820,
    y: 420,
    type: "PERMANENT",
  },
  {
    id: "sta-maitri",
    name: "Maitri Station",
    country: "India",
    coordinates: "70°46′S 11°44′E (Queen Maud)",
    x: 710,
    y: 580,
    type: "PERMANENT",
  },
];

export const mockNavigationService = {
  getStations: async (): Promise<ResearchStation[]> => {
    return [...MOCK_STATIONS];
  },
  getDestination: async () => {
    return MOCK_STATIONS[0]; // Rothera is destination
  },
};
