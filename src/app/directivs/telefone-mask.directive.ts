import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appTelefoneMask]'
})
export class TelefoneMaskDirective {
  private clearedByDelete = false;

  constructor(private elementRef: ElementRef<HTMLInputElement>) { }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Backspace' || event.key === 'Delete') {
      const input = this.elementRef.nativeElement;
      input.value = '';
    }
  }

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = this.elementRef.nativeElement;

    let telefoneNumerico = input.value.replace(/\D/g, '');
    if (telefoneNumerico.length > 11) {
      telefoneNumerico = telefoneNumerico.substring(0, 11);
    }

    if (telefoneNumerico.length > 6) {
      telefoneNumerico = `(${telefoneNumerico.substring(0, 2)}) ${telefoneNumerico.substring(2, 7)}-${telefoneNumerico.slice(7)}`;
    } else if (telefoneNumerico.length > 2) {
      telefoneNumerico = `(${telefoneNumerico.substring(0, 2)}) ${telefoneNumerico.substring(2)}`;
    } else if (telefoneNumerico.length > 0) {
      telefoneNumerico = `(${telefoneNumerico.substring(0, 2)})`;
    } else {
      telefoneNumerico = '';
    }

    input.value = telefoneNumerico;
  }
}
