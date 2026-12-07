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
  {"nome": "YOO", "categoria": "BICICLETA", "foto": "yoo.webp", "volts": null, "potencia": 350, "autonomia": 40, "velocidade": 32, "preco": null, "diferenciais": ["Cores: vermelha, cinza, verde, amarela, preta"]},
  {"nome": "STREET GO", "categoria": "BICICLETA", "foto": "street-go.webp", "volts": null, "potencia": 750, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "BIKE MTB", "categoria": "BICICLETA", "foto": "bike-mtb.webp", "volts": null, "potencia": 350, "autonomia": 35, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "S17", "categoria": "BICICLETA", "foto": "s17.webp", "volts": 60, "potencia": 750, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": ["Resistência à chuva"]},
  {"nome": "CROSS GT", "categoria": "BICICLETA", "foto": "cross-gt.webp", "volts": 48, "potencia": 1000, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": ["Banco de moto", "Resistência à chuva e lama"]},
  {"nome": "Y200", "categoria": "SCOOTER", "foto": "y200.webp", "volts": 48, "potencia": 350, "autonomia": 40, "velocidade": 32, "preco": null, "diferenciais": ["Capa de proteção p/ chuva", "Resistência à chuva"]},
  {"nome": "SCOOTER FULL", "categoria": "SCOOTER", "foto": "scooter-full.webp", "volts": 48, "potencia": 500, "autonomia": 35, "velocidade": 50, "preco": null, "diferenciais": []},
  {"nome": "FLOW", "categoria": "SCOOTER", "foto": "flow.webp", "volts": null, "potencia": 500, "autonomia": 40, "velocidade": 32, "preco": null, "diferenciais": ["Cartão NFC", "Bluetooth", "Alarme", "5 cores"]},
  {"nome": "STREET GO MOTO", "categoria": "SCOOTER", "foto": "street-go-moto.webp", "volts": null, "potencia": 1000, "autonomia": 50, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "CITY", "categoria": "SCOOTER", "foto": "city.webp", "volts": null, "potencia": 800, "autonomia": 35, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "COUNTRY", "categoria": "SCOOTER", "foto": "country.webp", "volts": 48, "potencia": 800, "autonomia": 40, "velocidade": 45, "preco": null, "diferenciais": ["Resistência à chuva", "Bateria de chumbo"]},
  {"nome": "S17 MOTO", "categoria": "MOTO", "foto": "s17-moto.webp", "volts": null, "potencia": 1000, "autonomia": 70, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "SUDU", "categoria": "MOTO", "foto": "sudu.webp", "volts": null, "potencia": 1000, "autonomia": 60, "velocidade": 32, "preco": null, "diferenciais": ["Som via Bluetooth", "Cartão NFC"]},
  {"nome": "MOTO ELÉTRICA SUDU", "categoria": "MOTO", "foto": "moto-eletrica-sudu.webp", "volts": 60, "potencia": 1000, "autonomia": 50, "velocidade": null, "preco": 14500, "diferenciais": ["Resistência à chuva"]},
  {"nome": "CITYCOCO", "categoria": "SCOOTER", "foto": "citycoco.webp", "volts": null, "potencia": 1000, "autonomia": 60, "velocidade": 32, "preco": null, "diferenciais": []},
  {"nome": "INGLATERRA LÍTIO", "categoria": "SCOOTER", "foto": "inglaterra-litio.webp", "volts": 60, "potencia": 1000, "autonomia": 70, "velocidade": null, "preco": 13500, "diferenciais": ["Bateria de lítio"]},
  {"nome": "INGLATERRA RETRÔ", "categoria": "SCOOTER", "foto": "inglaterra-retro.webp", "volts": null, "potencia": 1000, "autonomia": 60, "velocidade": null, "preco": 14000, "diferenciais": []},
  {"nome": "INGLATERRA 3000W", "categoria": "SCOOTER", "foto": "inglaterra-3000w.webp", "volts": 60, "potencia": 3000, "autonomia": 70, "velocidade": null, "preco": 14000, "diferenciais": []},
  {"nome": "CHOPPER", "categoria": "SCOOTER", "foto": "chopper.webp", "volts": 60, "potencia": 4000, "autonomia": 70, "velocidade": 80, "preco": null, "diferenciais": []},
  {"nome": "TRICICLO PLUS", "categoria": "TRICICLO", "foto": "triciclo-plus.webp", "volts": 48, "potencia": 600, "autonomia": 40, "velocidade": 32, "preco": null, "diferenciais": ["Modo ré"]},
  {"nome": "TRICICLO SUDU", "categoria": "TRICICLO", "foto": "triciclo-sudu.webp", "volts": 60, "potencia": 1000, "autonomia": 50, "velocidade": 32, "preco": null, "diferenciais": ["Resistência à chuva"]},
  {"nome": "TRICICLO AIMA", "categoria": "TRICICLO", "foto": "triciclo-aima.webp", "volts": null, "potencia": 1000, "autonomia": 50, "velocidade": 32, "preco": null, "diferenciais": []}
];
