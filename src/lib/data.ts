export type Status = "todo" | "doing" | "done";
export type Priority = "Haute" | "Moyenne" | "Basse";

export type Task = {
  id: number;
  title: string;
  status: Status;
  priority: Priority;
  due: string;
};

export type Project = {
  id: number;
  name: string;
  description: string;
  tasks: Task[];
};

export const projects: Project[] = [
  {
    id: 1,
    name: "Site web de l'entreprise",
    description: "Refonte complète du site vitrine avec nouvelle identité visuelle.",
    tasks: [
      { id: 1, title: "Maquettes de la page d'accueil", status: "done", priority: "Haute", due: "05 déc." },
      { id: 2, title: "Rédiger les textes", status: "doing", priority: "Moyenne", due: "15 déc." },
      { id: 3, title: "Intégrer le formulaire de contact", status: "todo", priority: "Basse", due: "20 déc." },
      { id: 4, title: "Tests sur mobile", status: "todo", priority: "Haute", due: "28 déc." },
    ],
  },
  {
    id: 2,
    name: "Application mobile",
    description: "Première version de l'application pour les clients.",
    tasks: [
      { id: 5, title: "Choisir la technologie", status: "done", priority: "Haute", due: "01 déc." },
      { id: 6, title: "Écran de connexion", status: "doing", priority: "Haute", due: "12 déc." },
      { id: 7, title: "Notifications", status: "todo", priority: "Moyenne", due: "30 déc." },
    ],
  },
  {
    id: 3,
    name: "Campagne marketing",
    description: "Préparer le lancement de janvier sur les réseaux sociaux.",
    tasks: [
      { id: 8, title: "Plan de publication", status: "done", priority: "Moyenne", due: "03 déc." },
      { id: 9, title: "Visuels des posts", status: "done", priority: "Basse", due: "08 déc." },
    ],
  },
];