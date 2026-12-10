export const perfil = {
  nome: "Filipe Roma Fiorio",
  formacao: "Estudante de Ciência da Computação",
  resumo: "Desenvolvo projetos de software, com interesse em sistemas e computação gráfica.",
  descricao: "Portfólio de Filipe Roma Fiorio, estudante de Ciência da Computação no Brasil. Projetos em C++, C, Java e Python, incluindo um emulador de Game Boy.",
  sobre: "Estudo Ciência da Computação no IFSP, no Brasil. Meu TCC é um emulador de Game Boy desenvolvido em C++ com SDL3.",
  tecnologias: ["C++", "C", "Java", "Python", "JavaScript", "SDL3", "MariaDB", "MySQL", "Linux", "Git", "Astro", "Node.js"],
  email: "filipefiorio@hotmail.com",
  linkedin: "https://www.linkedin.com/in/filipe-fiorio-472123302/",
  github: "https://github.com/FilipeFiorio",
  curriculo: "curriculo.pdf",
};

export interface Projeto {
  titulo: string;
  descricao: string;
  tecnologias: string[];
  link: string;
  rotuloLink: string;
  destaque?: string;
}

export const projetos: Projeto[] = [
  {
    titulo: "Emulador de Game Boy (DMG-01)",
    descricao: "Emulador do Game Boy original em desenvolvimento como trabalho de conclusão de curso.",
    tecnologias: ["C++", "SDL3"],
    link: "https://github.com/FilipeFiorio/emulador-gameboy",
    rotuloLink: "Código no GitHub",
    destaque: "TCC em andamento",
  },
  {
    titulo: "SDSS",
    descricao: "Simulador visual de estruturas de dados, como pilhas, filas, listas e árvores.",
    tecnologias: ["Java", "JSGE"],
    link: "https://github.com/FilipeFiorio/SDSS",
    rotuloLink: "Código no GitHub",
  },
  {
    titulo: "Mr. Guzão",
    descricao: "Jogo de plataforma 2D desenvolvido em C com a biblioteca raylib.",
    tecnologias: ["C", "raylib"],
    link: "https://github.com/FilipeFiorio/Mr.Guzao",
    rotuloLink: "Código no GitHub",
  },
  {
    titulo: "openVAR",
    descricao: "Projeto experimental que usa visão computacional para traçar a linha de impedimento em imagens de futebol.",
    tecnologias: ["Python", "OpenCV", "NumPy"],
    link: "https://github.com/FilipeFiorio/openVAR",
    rotuloLink: "Código no GitHub",
  },
  {
    titulo: "Simulador de Grafos",
    descricao: "Simulador de busca em largura (BFS) e em profundidade (DFS) em grafos.",
    tecnologias: ["Java"],
    link: "https://github.com/FilipeFiorio/Simulador-Grafos",
    rotuloLink: "Código no GitHub",
  },
  {
    titulo: "Meu Paint",
    descricao: "Editor de desenho em Java para trabalhar com linhas, retângulos, elipses e polígonos.",
    tecnologias: ["Java"],
    link: "https://github.com/FilipeFiorio/meu-paint-java",
    rotuloLink: "Código no GitHub",
  },
  {
    titulo: "Campo Minado",
    descricao: "Implementação do Campo Minado para a disciplina de Programação Orientada a Objetos.",
    tecnologias: ["Java"],
    link: "https://github.com/FilipeFiorio/Campo-Minado-Edicao-Definitiva",
    rotuloLink: "Código no GitHub",
  },
];
