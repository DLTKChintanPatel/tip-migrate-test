import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[trimCommaSeparatedString]'
})
export class TrimCommaSeparatedDirective {

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('blur', ['$event.target.value']) onBlur(value: string) {
    const trimmedValue = this.trimSpaces(value);
    this.renderer.setProperty(this.el.nativeElement, 'value', trimmedValue);
    // Dispatch input event to update the model in Angular
    this.el.nativeElement.dispatchEvent(new Event('input'));
  }

  private trimSpaces(value: string): string {
    return value
      .split(',')
      .map(item => item.trim())
      .filter(item => item !== '')
      .join(',');
  }
}
