class DevJobsAvatarElement extends HTMLElement {

  constructor() {
    super(); // llama al constructor de la clase base HTMLElement
    this.attachShadow({ mode: 'open' }); // crea un shadow DOM para encapsular el estilo y la estructura
  }

  createUrl(service, username) {
    return `https://unavatar.io/${service}/${username}`
  }

  render() {
    const service = this.getAttribute('service') ?? 'github';
    const username = this.getAttribute('username') ?? 'midudev';
    const size = this.getAttribute('size') ?? '40';
    const url = this.createUrl(service, username);

    this.shadowRoot.innerHTML = `
    <style>
      img {
        width: ${size}px;
        height: ${size}px;
        border-radius: 9999px;
      }
    </style>
    <img
    src="${url}"
    alt="Avatar de ${username}"
    class="avatar"
      />
    `
  }

  connectedCallback() { // se llama cuando el elemento se agrega al DOM
      this.render();
    }

  


}

customElements.define('devjob-avatar', DevJobsAvatarElement); // registra el nuevo web component