class CardNews extends HTMLElement {
    constructor() {
        super();
        /**
         * Anexando/criando uma sombra
         * 
         * closed -> O mundo exterior não pode alterar
         * Open -> O mundo exterior pode alterar
         */
        const shadow = this.attachShadow({ mode: "open" });

        shadow.appendChild(this.build());
        shadow.appendChild(this.styles());
    }

    build() {
        const componentRoot = document.createElement("div");
        componentRoot.setAttribute("class", "card");

        const cardLeft = document.createElement("div");
        cardLeft.setAttribute("class", "card__left");

        const autor = document.createElement("span");
        autor.textContent = "By " + (this.getAttribute("autor") || "Anonymous") + ".";

        const title = document.createElement("h1");

        const linkTitle = document.createElement("a");
        linkTitle.textContent = this.getAttribute("linkTitle");
        linkTitle.href = this.getAttribute("link-url") || "#";

        title.appendChild(linkTitle);

        const newsContent = document.createElement("p");
        newsContent.textContent = this.getAttribute("content");

        cardLeft.appendChild(autor);
        cardLeft.appendChild(title);
        cardLeft.appendChild(newsContent);

        const cardRight = document.createElement("div");
        cardRight.setAttribute("class", "card__right");

        const newsImage = document.createElement("img");
        newsImage.src = this.getAttribute("photo") || "assets/default-photo.webp";
        newsImage.alt = this.getAttribute("photoAlt") || "Foto da notícia";

        cardRight.appendChild(newsImage);

        componentRoot.appendChild(cardLeft);
        componentRoot.appendChild(cardRight);

        return componentRoot;
    }

    styles() {
        const style = document.createElement("style");

        style.textContent = `
          .card {  
            width: 80%;
            display: flex;
            justify-content: space-between;
            box-shadow: 9px 8px 27px 0px rgba(0, 0, 0, 0.75);
            -webkit-box-shadow: 9px 8px 27px 0px rgba(0, 0, 0, 0.75);
            -moz-box-shadow: 9px 8px 27px 0px rgba(0, 0, 0, 0.75);
          }
              
          .card__left {
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 10px;
          }
              
          .card__left > span {
            font-weight: 400;
          }
              
          .card__left > h1 {
            margin-top: 15px;
            font-size: 25px;
          }
              
          .card__left > h1 > a {
              color: black;
              text-decoration: none;
              font-weight: bold;
          }
              
          .card__left > p {
            color: #464646;
          }
        `;

        return style;
    }
}

// Definindo o componente
customElements.define("card-news", CardNews);