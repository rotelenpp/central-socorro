function getParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function getFilialById(filialId) {
  return SOS_DATA.filiais.find((filial) => filial.id === filialId);
}

function getOcorrenciasByFilial(filialId) {
  return SOS_DATA.ocorrenciasPorFilial?.[filialId] || SOS_DATA.ocorrenciasPadrao || [];
}

function getOcorrenciaById(filialId, ocorrenciaId) {
  return getOcorrenciasByFilial(filialId).find((item) => item.id === ocorrenciaId);
}

function formatPhoneForLink(phone) {
  return phone.replace(/\D/g, "");
}

function buildWhatsAppLink(phoneDigits, filialNome, ocorrenciaTitulo) {
  const message = `Olá, preciso de apoio. Filial: ${filialNome}. Ocorrência: ${ocorrenciaTitulo}.`;
  return `https://wa.me/55${phoneDigits}?text=${encodeURIComponent(message)}`;
}

const CANONICAL_CONTACT_PHONES = SOS_DATA.canonicalPhones || {
  energisa: "08005100116",
  eduardo: "(067) 99604-7985",
  flavio: "(067) 99645-2440",
  afranio: "(067) 99202-7514",
  lucas: "(067) 99693-5940",
  julio: "(067) 99851-6719",
  rodnei: "(067) 99647-2489",
  jecieli: "(067) 99844-8848",
  "jose-alfredo": "(051) 99957-8262",
  "paulo-affonso": "(067) 99836-2326",
  jairo: "(067) 99604-9121",
  getro: "(067) 99906-4151",
  ana: "(067) 99986-1486",
  alan: "(067) 99238-3962",
  alexandre: "(067) 99803-6463",
  weslley: "(067) 99283-8431",
  william: "(067) 99855-7356",
  raquel: "(067) 99257-2704"
};

function canUseWhatsApp(phoneDigits) {
  if (phoneDigits.startsWith("0800")) return false;
  if (phoneDigits === "190" || phoneDigits === "192" || phoneDigits === "193") return false;
  return phoneDigits.length >= 10;
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function normalizeNameForFile(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}

function getCanonicalPhoneByName(name, fallbackPhone) {
  const key = normalizeNameForFile(name);
  return CANONICAL_CONTACT_PHONES[key] || fallbackPhone;
}

function buildAvatarDataUri(initials) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="220" height="140">
      <rect width="100%" height="100%" fill="#ffeedf" />
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="700" fill="#b86a1f">
        ${initials}
      </text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function buildContactPhotoCandidates(contato) {
  if (contato.foto && contato.foto.trim()) {
    return [contato.foto.trim()];
  }

  const baseName = normalizeNameForFile(contato.nome);
  const basePath = `assets/contatos/${baseName}`;
  return [
    `${basePath}.jpeg`,
    `${basePath}.jpg`,
    `${basePath}.png`,
    `${basePath}.webp`
  ];
}

function renderIndexPage() {
  const container = document.getElementById("filiais-lista");
  if (!container) return;

  SOS_DATA.filiais.forEach((filial) => {
    const link = document.createElement("a");
    link.className = "btn-opcao";
    link.href = `ocorrencias.html?filial=${encodeURIComponent(filial.id)}`;
    link.textContent = filial.nome;
    container.appendChild(link);
  });
}

function renderOcorrenciasPage() {
  const container = document.getElementById("ocorrencias-lista");
  const filialAtual = document.getElementById("filial-atual");
  if (!container || !filialAtual) return;

  const filialId = getParam("filial");
  const filial = getFilialById(filialId);

  if (!filial) {
    filialAtual.textContent = "";
    container.innerHTML = '<p class="erro">Filial não encontrada.</p>';
    return;
  }

  filialAtual.textContent = `Filial selecionada: ${filial.nome}`;

  const ocorrencias = getOcorrenciasByFilial(filial.id);
  ocorrencias.forEach((ocorrencia) => {
    const link = document.createElement("a");
    link.className = "btn-opcao";
    link.href = `detalhe.html?filial=${encodeURIComponent(filial.id)}&ocorrencia=${encodeURIComponent(ocorrencia.id)}`;
    link.textContent = ocorrencia.titulo;
    container.appendChild(link);
  });
}

function renderDetalhePage() {
  const title = document.getElementById("titulo-ocorrencia");
  const filialText = document.getElementById("filial-ocorrencia");
  const passosLista = document.getElementById("passos-lista");
  const contatosLista = document.getElementById("contatos-lista");
  const voltar = document.getElementById("link-voltar-ocorrencias");
  if (!title || !filialText || !passosLista || !contatosLista || !voltar) return;

  const filialId = getParam("filial");
  const ocorrenciaId = getParam("ocorrencia");
  const filial = getFilialById(filialId);
  const ocorrencia = getOcorrenciaById(filialId, ocorrenciaId);
  const contatos = ocorrencia?.contatos || SOS_DATA.contatosPorFilial?.[filialId] || [];

  if (!filial || !ocorrencia) {
    title.textContent = "Ocorrência não encontrada";
    filialText.textContent = "";
    passosLista.innerHTML = '<li>Verifique o link e tente novamente.</li>';
    contatosLista.innerHTML = "";
    return;
  }

  title.textContent = ocorrencia.titulo;
  filialText.textContent = `Filial: ${filial.nome}`;
  voltar.href = `ocorrencias.html?filial=${encodeURIComponent(filial.id)}`;

  ocorrencia.passos.forEach((passo) => {
    const li = document.createElement("li");
    li.textContent = passo;
    passosLista.appendChild(li);
  });

  contatos.forEach((contato) => {
    const effectivePhone = getCanonicalPhoneByName(contato.nome, contato.telefone);
    const phoneDigits = formatPhoneForLink(effectivePhone);
    const initials = getInitials(contato.nome) || "CT";
    const fallbackAvatar = buildAvatarDataUri(initials);
    const item = document.createElement("div");
    item.className = "contact-item";

    const foto = document.createElement("img");
    foto.className = "contact-photo";
    const photoCandidates = buildContactPhotoCandidates(contato);
    let photoIndex = 0;
    foto.src = photoCandidates[photoIndex] || fallbackAvatar;
    foto.alt = `Foto de ${contato.nome}`;
    foto.loading = "lazy";
    foto.addEventListener("error", () => {
      photoIndex += 1;
      if (photoIndex < photoCandidates.length) {
        foto.src = photoCandidates[photoIndex];
        return;
      }
      foto.src = fallbackAvatar;
    });

    const nome = document.createElement("strong");
    nome.textContent = contato.nome;

    const numero = document.createElement("p");
    numero.className = "contact-phone";
    numero.textContent = effectivePhone;

    const actions = document.createElement("div");
    actions.className = "contact-actions";

    const callLink = document.createElement("a");
    callLink.className = "contact-action";
    callLink.href = `tel:${phoneDigits}`;
    callLink.textContent = "Ligar";

    const waLink = document.createElement("a");
    waLink.className = "contact-action";
    waLink.textContent = "WhatsApp";

    if (canUseWhatsApp(phoneDigits)) {
      waLink.href = buildWhatsAppLink(phoneDigits, filial.nome, ocorrencia.titulo);
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
    } else {
      waLink.href = "#";
      waLink.classList.add("contact-action-disabled");
      waLink.setAttribute("aria-disabled", "true");
    }

    actions.appendChild(callLink);
    actions.appendChild(waLink);

    item.appendChild(foto);
    item.appendChild(nome);
    item.appendChild(numero);
    item.appendChild(actions);
    contatosLista.appendChild(item);
  });
}

renderIndexPage();
renderOcorrenciasPage();
renderDetalhePage();
