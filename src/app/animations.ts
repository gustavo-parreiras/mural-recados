import { animate, state, style, transition, trigger } from "@angular/animations";

export const estadoDestacadoTrigger = trigger('estadoDestacado', [
    state('default', style({
      border: '2px solid #B2B6FF',
    })),
    state('destacado', style({
      border: '6px solid #B2B6FF',
      filter: 'brightness(92%)',
    })),
    //ease é para criar o efeito de mudança gradual para saber mais acesse easings.net
    transition('default => destacado', [
      animate('200ms ease-out', style({
        trasform: 'scale(1.02)'
      })),
      animate('200ms')
    ])
  ])

  //void é o estado vazio necessario quando o componente ainda nao esta presente no DOM
  //o * é usado quando nao e necessario mudar o estilo do componente assim funcionando para todos os estilos
  //:enter e :leave sinalizam o estado de entrada e saida
  export const estadoVisivelTrigger = trigger('estadoVisivel', [
    transition(':enter', [
      style({
        opacity: 0
      }),
      animate('300ms', style({
        opacity: 1
      }))
    ]),
    transition(':leave', [
      style({
        opacity: 1
      }),
      animate('300ms', style({
        opacity: 0
      }))
    ])
  ])

  export const checkedTrigger = trigger('checkedButton', [
    transition('* => checked', animate('400ms ease-in', style({
      transform: 'scale(0.4)'
    })))
  ])