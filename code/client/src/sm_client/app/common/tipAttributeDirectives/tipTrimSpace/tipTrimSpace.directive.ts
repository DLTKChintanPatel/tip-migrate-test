import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
    selector: 'input[type="text"], textarea',
    standalone: false
})
export class TipTrimSpaceDirective {
  constructor(private elementRef: ElementRef) {}

  @HostListener('blur')
  onBlur() {
    const element = this.elementRef.nativeElement;
    const value = element.value;
    const trimmedValue = value.trim();

    if(value !== trimmedValue) {
      element.value = trimmedValue;

      // Dispatch input event to ensure any other listeners are notified
      const event = new Event('input', { bubbles: true });
      element.dispatchEvent(event);
    }
  }
}