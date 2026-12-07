export interface RealWorldCase {
  id: string;
  company: string;
  year: string;
  title: string;
  mediaType: "Games" | "Movies & TV" | "eBooks";
  summary: string;
  takeaway: string;
}

export const REAL_WORLD_CASES: RealWorldCase[] = [
  {
    id: "sony-discovery",
    company: "Sony / PlayStation",
    year: "2023–2024",
    title: "Hundreds of Purchased TV Shows Scheduled for Removal",
    mediaType: "Movies & TV",
    summary:
      "PlayStation announced that over 1,300 Discovery TV titles users had explicitly 'bought' would be deleted from their personal libraries due to expiring licensing agreements. Sony only paused the removal after massive public backlash.",
    takeaway:
      "Even when a storefront charges full retail price, your library depends entirely on corporate licensing deals renewing behind the scenes.",
  },
  {
    id: "sony-helldivers",
    company: "Sony Interactive Entertainment",
    year: "2024",
    title: "Post-Launch Account Linking & Regional Delisting",
    mediaType: "Games",
    summary:
      "Months after selling Helldivers 2 on Steam, Sony attempted to make a PlayStation Network account mandatory to keep playing—effectively locking out paying customers in over 170 countries where PSN isn't even available.",
    takeaway:
      "Publishers can retroactively change the terms required to launch software you already paid for.",
  },
  {
    id: "ubisoft-the-crew",
    company: "Ubisoft",
    year: "2024",
    title: "The Crew Shut Down & Revoked From Libraries",
    mediaType: "Games",
    summary:
      "After shutting down servers for the 2014 racing game The Crew, Ubisoft didn't just turn off multiplayer—they revoked the game's license from players' Ubisoft Connect accounts, rendering a paid single-player experience completely unplayable.",
    takeaway:
      "When an 'always-online' server sunsets, your purchase evaporates unless the publisher chooses to patch in offline mode.",
  },
  {
    id: "amazon-1984",
    company: "Amazon",
    year: "2009",
    title: "George Orwell's 1984 Remotely Deleted From Kindles",
    mediaType: "eBooks",
    summary:
      "In a move dripping with irony, Amazon remotely reached into users' personal Kindle devices and deleted purchased copies of 1984 and Animal Farm (along with readers' personal notes) after discovering a third-party publisher lacked distribution rights.",
    takeaway:
      "Unlike a physical book on a shelf, digital files tied to cloud ecosystems can be altered or wiped without your permission.",
  },
];