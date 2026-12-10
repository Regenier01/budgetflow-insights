/**
 * Dados de estoque pecuária por mês (importados de Estoque/Estoque MM.YYYY.xlsx).
 * Fluxo independente do orçado/realizado.
 * Regenerar: npm run estoque:import
 */
import type { EstoquePecuariaSnapshot } from '@/types/estoque';

export const ESTOQUE_PECUARIA_SNAPSHOTS: EstoquePecuariaSnapshot[] = [
  {
    "fileName": "Estoque 04.2026.xlsx",
    "mesKey": "2026-04",
    "mesLabel": "abril/2026",
    "mesShort": "Abr",
    "departamentos": [
      {
        "departamento": "Fazenda Vera Cruz - Furnas",
        "quantidade": 1565
      },
      {
        "departamento": "Confinamento",
        "quantidade": 15811
      },
      {
        "departamento": "Fazenda Porteiras",
        "quantidade": 123
      },
      {
        "departamento": "Fazenda Codora",
        "quantidade": 996
      },
      {
        "departamento": "Fazenda Jóia Bonópolis",
        "quantidade": 10427
      },
      {
        "departamento": "Fazenda Covoá",
        "quantidade": 55
      },
      {
        "departamento": "Fazenda Bandeirantes",
        "quantidade": 8488
      },
      {
        "departamento": "Fazenda Jóia Mutunópolis",
        "quantidade": 3634
      },
      {
        "departamento": "Centro Comercial de Touros",
        "quantidade": 117
      },
      {
        "departamento": "Fazenda União",
        "quantidade": 749
      },
      {
        "departamento": "Fazenda Canadá",
        "quantidade": 1139
      },
      {
        "departamento": "Fazenda Aroeira",
        "quantidade": 302
      }
    ],
    "categorias": [
      {
        "categoria": "MATRIZES",
        "custoMedio": 2254.7180909925864
      },
      {
        "categoria": "REPRODUTORES",
        "custoMedio": 6465.389128647082
      },
      {
        "categoria": "BEZERROS ATÉ 1 ANO",
        "custoMedio": 3914.0711242008433
      },
      {
        "categoria": "BEZERRAS ATÉ 1 ANO",
        "custoMedio": 3443.2658595110815
      },
      {
        "categoria": "BEZERROS DE 1 A 2 ANOS",
        "custoMedio": 4319.026130585153
      },
      {
        "categoria": "BEZERRAS DE 1 A 2 ANOS",
        "custoMedio": 3251.8476089788837
      },
      {
        "categoria": "NOVILHOS DE 24 A 36 MESES",
        "custoMedio": 5302.14151622294
      },
      {
        "categoria": "NOVILHAS DE 24 A 36 MESES",
        "custoMedio": 3929.6810582712046
      },
      {
        "categoria": "NOVILHOS + 36 MESES",
        "custoMedio": 8104.279015001525
      },
      {
        "categoria": "CONFINAMENTO",
        "custoMedio": 5194.344060316553
      }
    ],
    "insumos": [
      {
        "nome": "Grãos Reidratados",
        "quantidadeKg": 5351514,
        "valorTotal": 3020613.35,
        "precoKg": 0.5644408946701812
      }
    ],
    "recria": [
      {
        "categoria": "MACHO RECRIA",
        "quantidade": 19836,
        "custoMedio": 4246.406897339023
      },
      {
        "categoria": "FEMEA RECRIA",
        "quantidade": 4357,
        "custoMedio": 3452.885746468381
      }
    ],
    "totalQuantidadeDepartamentos": 43406,
    "sourceFile": "Estoque 04.2026.xlsx"
  },
  {
    "fileName": "Estoque 05.2026.xlsx",
    "mesKey": "2026-05",
    "mesLabel": "maio/2026",
    "mesShort": "Mai",
    "departamentos": [
      {
        "departamento": "Fazenda Vera Cruz - Furnas",
        "quantidade": 1922
      },
      {
        "departamento": "Confinamento",
        "quantidade": 23041
      },
      {
        "departamento": "Fazenda Porteiras",
        "quantidade": 123
      },
      {
        "departamento": "Fazenda Codora",
        "quantidade": 919
      },
      {
        "departamento": "Fazenda Jóia Bonópolis",
        "quantidade": 10170
      },
      {
        "departamento": "Fazenda Covoá",
        "quantidade": 156
      },
      {
        "departamento": "Fazenda Bandeirantes",
        "quantidade": 7140
      },
      {
        "departamento": "Fazenda Jóia Mutunópolis",
        "quantidade": 5046
      },
      {
        "departamento": "Centro Comercial de Touros",
        "quantidade": 46
      },
      {
        "departamento": "Fazenda União",
        "quantidade": 549
      },
      {
        "departamento": "Fazenda Canandá",
        "quantidade": 1064
      },
      {
        "departamento": "Fazenda Aroeira",
        "quantidade": 254
      }
    ],
    "categorias": [
      {
        "categoria": "MATRIZES",
        "custoMedio": 2254.0009695275444
      },
      {
        "categoria": "REPRODUTORES",
        "custoMedio": 6728.866658516415
      },
      {
        "categoria": "BEZERROS ATÉ 1 ANO",
        "custoMedio": 3967.2589391046113
      },
      {
        "categoria": "BEZERRAS ATÉ 1 ANO",
        "custoMedio": 3543.104295047696
      },
      {
        "categoria": "BEZERROS DE 1 A 2 ANOS",
        "custoMedio": 4356.075894961236
      },
      {
        "categoria": "BEZERRAS DE 1 A 2 ANOS",
        "custoMedio": 3347.9099158386416
      },
      {
        "categoria": "NOVILHOS DE 24 A 36 MESES",
        "custoMedio": 4951.047338760845
      },
      {
        "categoria": "NOVILHAS DE 24 A 36 MESES",
        "custoMedio": 4027.2556238628295
      },
      {
        "categoria": "NOVILHOS + 36 MESES",
        "custoMedio": 8304.573519673473
      },
      {
        "categoria": "CONFINAMENTO",
        "custoMedio": 5284.67972864526
      }
    ],
    "insumos": [
      {
        "nome": "Grãos Reidratados",
        "quantidadeKg": 5351514,
        "valorTotal": 3020613.35,
        "precoKg": 0.5644408946701812
      }
    ],
    "recria": [
      {
        "categoria": "MACHO RECRIA",
        "quantidade": 19705,
        "custoMedio": 4267.893682836793
      },
      {
        "categoria": "FEMEA RECRIA",
        "quantidade": 4278,
        "custoMedio": 3553.4365202112817
      }
    ],
    "totalQuantidadeDepartamentos": 50430,
    "sourceFile": "Estoque 05.2026.xlsx"
  },
  {
    "fileName": "Estoque 06.2026.xlsx",
    "mesKey": "2026-06",
    "mesLabel": "junho/2026",
    "mesShort": "Jun",
    "departamentos": [
      {
        "departamento": "Fazenda Vera Cruz - Furnas",
        "quantidade": 2186
      },
      {
        "departamento": "Confinamento",
        "quantidade": 21040
      },
      {
        "departamento": "Fazenda Porteiras",
        "quantidade": 76
      },
      {
        "departamento": "Fazenda Codora",
        "quantidade": 919
      },
      {
        "departamento": "Fazenda Jóia Bonópolis",
        "quantidade": 8200
      },
      {
        "departamento": "Fazenda Covoá",
        "quantidade": 69
      },
      {
        "departamento": "Fazenda Bandeirantes",
        "quantidade": 5535
      },
      {
        "departamento": "Fazenda Jóia Mutunópolis",
        "quantidade": 6348
      },
      {
        "departamento": "Centro Comercial de Touros",
        "quantidade": 114
      },
      {
        "departamento": "Fazenda União",
        "quantidade": 548
      },
      {
        "departamento": "Fazenda Canandá",
        "quantidade": 1064
      },
      {
        "departamento": "Fazenda Aroeira",
        "quantidade": 254
      }
    ],
    "categorias": [
      {
        "categoria": "MATRIZES",
        "custoMedio": 2342.695074243104
      },
      {
        "categoria": "REPRODUTORES",
        "custoMedio": 6791.016231237853
      },
      {
        "categoria": "BEZERROS ATÉ 1 ANO",
        "custoMedio": 4149.987670102078
      },
      {
        "categoria": "BEZERRAS ATÉ 1 ANO",
        "custoMedio": 3700.091919137893
      },
      {
        "categoria": "BEZERROS DE 1 A 2 ANOS",
        "custoMedio": 4461.2614486615
      },
      {
        "categoria": "BEZERRAS DE 1 A 2 ANOS",
        "custoMedio": 3084.4939370192583
      },
      {
        "categoria": "NOVILHOS DE 24 A 36 MESES",
        "custoMedio": 4648.720725227565
      },
      {
        "categoria": "NOVILHAS DE 24 A 36 MESES",
        "custoMedio": 4116.374042859708
      },
      {
        "categoria": "NOVILHOS + 36 MESES",
        "custoMedio": 8498.902033646209
      },
      {
        "categoria": "CONFINAMENTO",
        "custoMedio": 5439.295614470939
      }
    ],
    "insumos": [
      {
        "nome": "Palha de milho",
        "quantidadeKg": 1562320,
        "valorTotal": 843652.8,
        "precoKg": 0.54
      },
      {
        "nome": "Grãos Reidratados",
        "quantidadeKg": 7556561,
        "valorTotal": 4458370.99,
        "precoKg": 0.5900000000000001
      }
    ],
    "recria": [
      {
        "categoria": "MACHO RECRIA",
        "quantidade": 18399,
        "custoMedio": 4391.762748173994
      },
      {
        "categoria": "FEMEA RECRIA",
        "quantidade": 4866,
        "custoMedio": 2996.5954727296535
      }
    ],
    "totalQuantidadeDepartamentos": 46353,
    "sourceFile": "Estoque 06.2026.xlsx"
  },
  {
    "fileName": "Estoque 07.2026.xlsx",
    "mesKey": "2026-07",
    "mesLabel": "julho/2026",
    "mesShort": "Jul",
    "departamentos": [
      {
        "departamento": "Fazenda Vera Cruz - Furnas",
        "quantidade": 2332
      },
      {
        "departamento": "Confinamento",
        "quantidade": 19744
      },
      {
        "departamento": "Fazenda Porteiras",
        "quantidade": 75
      },
      {
        "departamento": "Fazenda Codora",
        "quantidade": 659
      },
      {
        "departamento": "Fazenda Jóia Bonópolis",
        "quantidade": 7114
      },
      {
        "departamento": "Fazenda Covoá",
        "quantidade": 160
      },
      {
        "departamento": "Fazenda Bandeirantes",
        "quantidade": 5359
      },
      {
        "departamento": "Fazenda Jóia Mutunópolis",
        "quantidade": 6227
      },
      {
        "departamento": "Centro Comercial de Touros",
        "quantidade": 181
      },
      {
        "departamento": "Fazenda União",
        "quantidade": 548
      },
      {
        "departamento": "Fazenda Canadá",
        "quantidade": 944
      },
      {
        "departamento": "Fazenda Aroeira",
        "quantidade": 254
      }
    ],
    "categorias": [
      {
        "categoria": "MATRIZES",
        "custoMedio": 2373.427327712773
      },
      {
        "categoria": "REPRODUTORES",
        "custoMedio": 7091.612078307114
      },
      {
        "categoria": "BEZERROS ATÉ 1 ANO",
        "custoMedio": 4272.387759741925
      },
      {
        "categoria": "BEZERRAS ATÉ 1 ANO",
        "custoMedio": 3821.0163884622807
      },
      {
        "categoria": "BEZERROS DE 1 A 2 ANOS",
        "custoMedio": 4560.626768963341
      },
      {
        "categoria": "BEZERRAS DE 1 A 2 ANOS",
        "custoMedio": 3184.7176940449317
      },
      {
        "categoria": "NOVILHOS DE 24 A 36 MESES",
        "custoMedio": 4999.646588965831
      },
      {
        "categoria": "NOVILHAS DE 24 A 36 MESES",
        "custoMedio": 4263.668142761453
      },
      {
        "categoria": "NOVILHOS + 36 MESES",
        "custoMedio": 8827.664926184663
      },
      {
        "categoria": "CONFINAMENTO",
        "custoMedio": 5623.6296794925265
      }
    ],
    "insumos": [
      {
        "nome": "Palha de milho",
        "quantidadeKg": 1528658,
        "valorTotal": 1128964.52,
        "precoKg": 0.738533092424859
      },
      {
        "nome": "Grãos Reidratados",
        "quantidadeKg": 8465313,
        "valorTotal": 6505767.26,
        "precoKg": 0.7685205803967319
      }
    ],
    "recria": [
      {
        "categoria": "MACHO RECRIA",
        "quantidade": 17411,
        "custoMedio": 4500.890523171334
      },
      {
        "categoria": "FEMEA RECRIA",
        "quantidade": 4560,
        "custoMedio": 3576.4245975512213
      }
    ],
    "totalQuantidadeDepartamentos": 43597,
    "sourceFile": "Estoque 07.2026.xlsx"
  },
  {
    "fileName": "Estoque 08.2026.xlsx",
    "mesKey": "2026-08",
    "mesLabel": "agosto/2026",
    "mesShort": "Ago",
    "departamentos": [
      {
        "departamento": "Fazenda Vera Cruz - Furnas",
        "quantidade": 905
      },
      {
        "departamento": "Confinamento",
        "quantidade": 22349
      },
      {
        "departamento": "Fazenda Porteiras",
        "quantidade": 78
      },
      {
        "departamento": "Fazenda Codora",
        "quantidade": 603
      },
      {
        "departamento": "Fazenda Jóia Bonópolis",
        "quantidade": 6334
      },
      {
        "departamento": "Fazenda Covoá",
        "quantidade": 4
      },
      {
        "departamento": "Fazenda Bandeirantes",
        "quantidade": 4783
      },
      {
        "departamento": "Fazenda Jóia Mutunópolis",
        "quantidade": 6235
      },
      {
        "departamento": "Centro Comercial de Touros",
        "quantidade": 395
      },
      {
        "departamento": "Fazenda União",
        "quantidade": 459
      },
      {
        "departamento": "Fazenda Canadá",
        "quantidade": 1056
      },
      {
        "departamento": "Fazenda Aroeira",
        "quantidade": 582
      }
    ],
    "categorias": [
      {
        "categoria": "MATRIZES",
        "custoMedio": 2373.427327712773
      },
      {
        "categoria": "REPRODUTORES",
        "custoMedio": 6914.685253199015
      },
      {
        "categoria": "BEZERROS ATÉ 1 ANO",
        "custoMedio": 4408.0644800051
      },
      {
        "categoria": "BEZERRAS ATÉ 1 ANO",
        "custoMedio": 3833.187348481709
      },
      {
        "categoria": "BEZERROS DE 1 A 2 ANOS",
        "custoMedio": 4679.307021510084
      },
      {
        "categoria": "BEZERRAS DE 1 A 2 ANOS",
        "custoMedio": 2945.0174291824337
      },
      {
        "categoria": "NOVILHOS DE 24 A 36 MESES",
        "custoMedio": 5270.556403494391
      },
      {
        "categoria": "NOVILHAS DE 24 A 36 MESES",
        "custoMedio": 4397.168405895721
      },
      {
        "categoria": "NOVILHOS + 36 MESES",
        "custoMedio": 8919.16819695462
      },
      {
        "categoria": "CONFINAMENTO",
        "custoMedio": 5634.975381836114
      }
    ],
    "insumos": [
      {
        "nome": "Palha de milho",
        "quantidadeKg": 6908753.74,
        "valorTotal": 1015789.52,
        "precoKg": 0.14702934251641164
      },
      {
        "nome": "Grãos Reidratados",
        "quantidadeKg": 9295014,
        "valorTotal": 5630964.99,
        "precoKg": 0.6058048960442663
      }
    ],
    "recria": [
      {
        "categoria": "MACHO RECRIA",
        "quantidade": 14825,
        "custoMedio": 4607.883537323338
      },
      {
        "categoria": "FEMEA RECRIA",
        "quantidade": 4131,
        "custoMedio": 3741.1791493090295
      }
    ],
    "totalQuantidadeDepartamentos": 43783,
    "sourceFile": "Estoque 08.2026.xlsx"
  },
  {
    "fileName": "Estoque 09.2026.xlsx",
    "mesKey": "2026-09",
    "mesLabel": "setembro/2026",
    "mesShort": "Set",
    "departamentos": [
      {
        "departamento": "Fazenda Vera Cruz - Furnas",
        "quantidade": 891
      },
      {
        "departamento": "Confinamento",
        "quantidade": 20489
      },
      {
        "departamento": "Fazenda Porteiras",
        "quantidade": 80
      },
      {
        "departamento": "Fazenda Codora",
        "quantidade": 533
      },
      {
        "departamento": "Fazenda Jóia Bonópolis",
        "quantidade": 5915
      },
      {
        "departamento": "Fazenda Covoá",
        "quantidade": 236
      },
      {
        "departamento": "Fazenda Bandeirantes",
        "quantidade": 5029
      },
      {
        "departamento": "Fazenda Jóia Mutunópolis",
        "quantidade": 5485
      },
      {
        "departamento": "Centro Comercial de Touros",
        "quantidade": 645
      },
      {
        "departamento": "Fazenda União",
        "quantidade": 327
      },
      {
        "departamento": "Fazenda Canadá",
        "quantidade": 630
      },
      {
        "departamento": "Fazenda Aroeira",
        "quantidade": 805
      }
    ],
    "categorias": [
      {
        "categoria": "MATRIZES",
        "custoMedio": 2396.7144428707725
      },
      {
        "categoria": "REPRODUTORES",
        "custoMedio": 6838.22634661825
      },
      {
        "categoria": "BEZERROS ATÉ 1 ANO",
        "custoMedio": 4358.5661543656815
      },
      {
        "categoria": "BEZERRAS ATÉ 1 ANO",
        "custoMedio": 3595.251963100155
      },
      {
        "categoria": "BEZERROS DE 1 A 2 ANOS",
        "custoMedio": 4823.140498287183
      },
      {
        "categoria": "BEZERRAS DE 1 A 2 ANOS",
        "custoMedio": 3075.892985385574
      },
      {
        "categoria": "NOVILHOS DE 24 A 36 MESES",
        "custoMedio": 5453.117543011923
      },
      {
        "categoria": "NOVILHAS DE 24 A 36 MESES",
        "custoMedio": 4602.465719981354
      },
      {
        "categoria": "NOVILHOS + 36 MESES",
        "custoMedio": 8822.56970869755
      },
      {
        "categoria": "CONFINAMENTO",
        "custoMedio": 5969.16082059876
      }
    ],
    "insumos": [
      {
        "nome": "Palha de milho",
        "quantidadeKg": 6908753.74,
        "valorTotal": 1034245.86,
        "precoKg": 0.1497007852533473
      },
      {
        "nome": "Grãos Reidratados",
        "quantidadeKg": 9298851,
        "valorTotal": 7497603.65,
        "precoKg": 0.8062935571287249
      }
    ],
    "recria": [
      {
        "categoria": "MACHO RECRIA",
        "quantidade": 13983,
        "custoMedio": 4655.516500774834
      },
      {
        "categoria": "FEMEA RECRIA",
        "quantidade": 4969,
        "custoMedio": 3176.415392658833
      }
    ],
    "totalQuantidadeDepartamentos": 41065,
    "sourceFile": "Estoque 09.2026.xlsx"
  },
  {
    "fileName": "Estoque 10.2026.xlsx",
    "mesKey": "2026-10",
    "mesLabel": "outubro/2026",
    "mesShort": "Out",
    "departamentos": [
      {
        "departamento": "Fazenda Vera Cruz - Furnas",
        "quantidade": 1189
      },
      {
        "departamento": "Confinamento",
        "quantidade": 16325
      },
      {
        "departamento": "Fazenda Porteiras",
        "quantidade": 82
      },
      {
        "departamento": "Fazenda Codora",
        "quantidade": 559
      },
      {
        "departamento": "Fazenda Jóia Bonópolis",
        "quantidade": 5454
      },
      {
        "departamento": "Fazenda Covoá",
        "quantidade": 64
      },
      {
        "departamento": "Fazenda Bandeirantes",
        "quantidade": 5895
      },
      {
        "departamento": "Fazenda Jóia Mutunópolis",
        "quantidade": 5484
      },
      {
        "departamento": "Centro Comercial de Touros",
        "quantidade": 424
      },
      {
        "departamento": "Fazenda União",
        "quantidade": 202
      },
      {
        "departamento": "Fazenda Canadá",
        "quantidade": 630
      },
      {
        "departamento": "Fazenda Aroeira",
        "quantidade": 810
      }
    ],
    "categorias": [
      {
        "categoria": "MATRIZES",
        "custoMedio": 2378.737986130577
      },
      {
        "categoria": "REPRODUTORES",
        "custoMedio": 7477.239852105509
      },
      {
        "categoria": "BEZERROS ATÉ 1 ANO",
        "custoMedio": 4257.109918971239
      },
      {
        "categoria": "BEZERRAS ATÉ 1 ANO",
        "custoMedio": 3468.36570532645
      },
      {
        "categoria": "BEZERROS DE 1 A 2 ANOS",
        "custoMedio": 4879.820325163592
      },
      {
        "categoria": "BEZERRAS DE 1 A 2 ANOS",
        "custoMedio": 3219.29585132662
      },
      {
        "categoria": "NOVILHOS DE 24 A 36 MESES",
        "custoMedio": 5909.40271682865
      },
      {
        "categoria": "NOVILHAS DE 24 A 36 MESES",
        "custoMedio": 4792.123901744218
      },
      {
        "categoria": "NOVILHOS + 36 MESES",
        "custoMedio": 8196.513359582214
      },
      {
        "categoria": "CONFINAMENTO",
        "custoMedio": 6208.825748256242
      }
    ],
    "insumos": [
      {
        "nome": "Palha de milho",
        "quantidadeKg": 5809803.74,
        "valorTotal": 888605.57,
        "precoKg": 0.1529493266497157
      },
      {
        "nome": "Grãos Reidratados",
        "quantidadeKg": 7428741,
        "valorTotal": 6561701.39,
        "precoKg": 0.8832857936492873
      }
    ],
    "recria": [
      {
        "categoria": "MACHO RECRIA",
        "quantidade": 14368,
        "custoMedio": 4639.178586365204
      },
      {
        "categoria": "FEMEA RECRIA",
        "quantidade": 5037,
        "custoMedio": 3135.6081041564717
      }
    ],
    "totalQuantidadeDepartamentos": 37118,
    "sourceFile": "Estoque 10.2026.xlsx"
  },
  {
    "fileName": "Estoque 11.2026.xlsx",
    "mesKey": "2026-11",
    "mesLabel": "novembro/2026",
    "mesShort": "Nov",
    "departamentos": [
      {
        "departamento": "Fazenda Vera Cruz - Furnas",
        "quantidade": 2254
      },
      {
        "departamento": "Confinamento",
        "quantidade": 14246
      },
      {
        "departamento": "Fazenda Porteiras",
        "quantidade": 82
      },
      {
        "departamento": "Fazenda Codora",
        "quantidade": 841
      },
      {
        "departamento": "Fazenda Jóia Bonópolis",
        "quantidade": 5554
      },
      {
        "departamento": "Fazenda Covoá",
        "quantidade": 119
      },
      {
        "departamento": "Fazenda Bandeirantes",
        "quantidade": 7112
      },
      {
        "departamento": "Fazenda Jóia Mutunópolis",
        "quantidade": 4796
      },
      {
        "departamento": "Centro Comercial de Touros",
        "quantidade": 333
      },
      {
        "departamento": "Fazenda União",
        "quantidade": 204
      },
      {
        "departamento": "Fazenda Canadá",
        "quantidade": 610
      },
      {
        "departamento": "Fazenda Aroeira",
        "quantidade": 813
      }
    ],
    "categorias": [
      {
        "categoria": "MATRIZES",
        "custoMedio": 2453.405764396348
      },
      {
        "categoria": "REPRODUTORES",
        "custoMedio": 8378.33123628246
      },
      {
        "categoria": "BEZERROS ATÉ 1 ANO",
        "custoMedio": 4269.319974019304
      },
      {
        "categoria": "BEZERRAS ATÉ 1 ANO",
        "custoMedio": 3434.1913080280056
      },
      {
        "categoria": "BEZERROS DE 1 A 2 ANOS",
        "custoMedio": 4984.5195297691935
      },
      {
        "categoria": "BEZERRAS DE 1 A 2 ANOS",
        "custoMedio": 3408.3807939110156
      },
      {
        "categoria": "NOVILHOS DE 24 A 36 MESES",
        "custoMedio": 5723.989859830911
      },
      {
        "categoria": "NOVILHAS DE 24 A 36 MESES",
        "custoMedio": 4817.983136120033
      },
      {
        "categoria": "NOVILHOS + 36 MESES",
        "custoMedio": 8959.422496800138
      },
      {
        "categoria": "CONFINAMENTO",
        "custoMedio": 6438.12253322183
      }
    ],
    "insumos": [
      {
        "nome": "Palha de milho",
        "quantidadeKg": 3404090,
        "valorTotal": 530900.24,
        "precoKg": 0.15595951928415525
      },
      {
        "nome": "Grãos Reidratados",
        "quantidadeKg": 6403101,
        "valorTotal": 5192297.11,
        "precoKg": 0.8109035153435812
      }
    ],
    "recria": [
      {
        "categoria": "MACHO RECRIA",
        "quantidade": 16272,
        "custoMedio": 4732.458954368466
      },
      {
        "categoria": "FEMEA RECRIA",
        "quantidade": 4508,
        "custoMedio": 3533.964096533113
      }
    ],
    "totalQuantidadeDepartamentos": 36964,
    "sourceFile": "Estoque 11.2026.xlsx"
  }
];
