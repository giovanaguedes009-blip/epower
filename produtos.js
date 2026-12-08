// ============================================================
// LISTA DE PRODUTOS - edite aqui para trocar preços, dados ou
// adicionar/remover modelos.
//
// categoria: BICICLETA, SCOOTER, MOTO, CITYCOCO ou TRICICLO
// foto: nome do arquivo dentro da pasta "imagens"
// volts: número ou null (se não souber)
// preco: número sem pontos (ex.: 7500) ou null para "Consulte o valor"
// diferenciais: lista de textos curtos, ou [] se não houver
// ============================================================
var PRODUTOS = [
  {"nome": "YOO Fleek", "categoria": "BICICLETA", "foto": "yoo.webp", "volts": null, "potencia": 350, "autonomia": 40, "velocidade": 32, "preco": null, "diferenciais": ["Cores: vermelha, cinza, verde, amarela, preta"]},
  {"nome": "Street Go!", "categoria": "BICICLETA", "foto": "street-go.png", "volts": null, "potencia": 750, "autonomia": 60, "velocidade": 32, "preco": null, "diferenciais": ["Bateria Lítio /removivel"]},
  {"nome": "S40", "categoria": "BICICLETA", "foto": "street-go.webp", "volts": null, "potencia": 750, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "S17", "categoria": "BICICLETA", "foto": "s17.webp", "volts": 60, "potencia": 750, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": ["Resistência à chuva"]},
  {"nome": "CROSS GT", "categoria": "BICICLETA", "foto": "cross-gt.webp", "volts": 48, "potencia": 1000, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": ["Banco de moto", "Resistência à chuva e lama"]},
  {"nome": "Y200", "categoria": "SCOOTER", "foto": "y200.webp", "volts": 48, "potencia": 350, "autonomia": 40, "velocidade": 32, "preco": null, "diferenciais": ["Capa de proteção p/ chuva", "Resistência à chuva"]},
  {"nome": "SCOOTER FULL", "categoria": "SCOOTER", "foto": "scooter-full.webp", "volts": 48, "potencia": 500, "autonomia": 35, "velocidade": 50, "preco": null, "diferenciais": []},
  {"nome": "FLOW", "categoria": "SCOOTER", "foto": "flow.webp", "volts": null, "potencia": 500, "autonomia": 40, "velocidade": 32, "preco": null, "diferenciais": ["Cartão NFC", "Bluetooth", "Alarme", "5 cores"]},
  {"nome": "Attack", "categoria": "SCOOTER", "foto": "street-go-moto.webp", "volts": null, "potencia": 1000, "autonomia": 50, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "CITY", "categoria": "SCOOTER", "foto": "city.webp", "volts": null, "potencia": 800, "autonomia": 35, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "COUNTRY", "categoria": "SCOOTER", "foto": "country.webp", "volts": 48, "potencia": 800, "autonomia": 40, "velocidade": 45, "preco": null, "diferenciais": ["Resistência à chuva", "Bateria de chumbo"]},
  {"nome": "We35", "categoria": "MOTO", "foto": "s17-moto.webp", "volts": null, "potencia": 1000, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "SUDU", "categoria": "MOTO", "foto": "sudu.png", "volts": null, "potencia": 1000, "autonomia": 60, "velocidade": 32, "preco": null, "diferenciais": ["Som via Bluetooth", "Cartão NFC"]},
  {"nome": "MOTO ELÉTRICA SUDU", "categoria": "MOTO", "foto": "moto-eletrica-sudu.webp", "volts": 60, "potencia": 1000, "autonomia": 50, "velocidade": 32, "preco": null, "diferenciais": ["Resistência à chuva"]},
  {"nome": "Forza", "categoria": "MOTO", "foto": "forza.png", "volts": 60, "potencia": 1000, "autonomia": 100, "velocidade": 32, "preco": null, "diferenciais": ["Resistência à chuva","Bagageiro", "Bateria Removível", "Cores: vermelha, azul, branca"]},
  {"nome": "X21", "categoria": "SCOOTER", "foto": "x21.png", "volts": null, "potencia": 1000, "autonomia": 60, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "INGLATERRA LÍTIO", "categoria": "SCOOTER", "foto": "inglaterra-litio.webp", "volts": 60, "potencia": 1000, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": ["Bateria de lítio"]},
  {"nome": "RETRÔ - Capuccino", "categoria": "SCOOTER", "foto": "inglaterra-retro.webp", "volts": null, "potencia": 1000, "autonomia": 60, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "INGLATERRA 3000W", "categoria": "SCOOTER", "foto": "inglaterra-3000w.webp", "volts": 60, "potencia": 3000, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "CHOPPER", "categoria": "SCOOTER", "foto": "chopper.webp", "volts": 60, "potencia": 4000, "autonomia": 70, "velocidade": 80, "preco": null, "diferenciais": []},
  {"nome": "TRICICLO PLUS", "categoria": "TRICICLO", "foto": "triciclo-plus.webp", "volts": 48, "potencia": 600, "autonomia": 40, "velocidade": 32, "preco": null, "diferenciais": ["Modo ré"]},
  {"nome": "TRICICLO SUDU", "categoria": "TRICICLO", "foto": "triciclo-sudu.png", "volts": 60, "potencia": 1000, "autonomia": 50, "velocidade": 32, "preco": null, "diferenciais": ["Resistência à chuva"]},
  {"nome": "TRICICLO AIMA", "categoria": "TRICICLO", "foto": "triciclo-aima.webp", "volts": null, "potencia": 1000, "autonomia": 50, "velocidade": 32, "preco": null, "diferenciais": []}
];
