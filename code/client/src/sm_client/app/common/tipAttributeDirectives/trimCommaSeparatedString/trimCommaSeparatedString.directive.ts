import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
    selector: '[trimCommaSeparatedString]',
    standalone: false
})
export class TrimCommaSeparatedDirective {

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('blur', ['$event.target.value']) onBlur(value: string) {
    const element = this.el.nativeElement;
    const trimmedValue = this.trimSpaces(value);
    const originalValue = element.value;

    if(originalValue !== trimmedValue) {
      this.renderer.setProperty(element, 'value', trimmedValue);
      // Dispatch input event to update the model in Angular
      element.dispatchEvent(new Event('input'));
    }
  }

  private trimSpaces(value: string): string {
    return value
      .split(',')
      .map(item => item.trim())
      .filter(item => item !== '')
      .join(',');
  }
}
