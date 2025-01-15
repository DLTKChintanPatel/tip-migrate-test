import { Directive, ElementRef, HostListener, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: 'input[type="text"], textarea', // Automatically applies to all text inputs and textareas
})
export class TrimSpaceDirective {
  constructor(
    private elementRef: ElementRef,
    @Optional() private ngControl: NgControl
  ) {
    console.log('TrimInputDirective applied to:', elementRef.nativeElement);
}

  @HostListener('blur')
  onBlur() {
    const element = this.elementRef.nativeElement;
    const value = element.value;
    const trimmedValue = value.trim();

    // Update the input's value
    element.value = trimmedValue;

    // // If using Reactive or Template-driven forms, update the model
    // if (this.ngControl?.control) {
    //   this.ngControl.control.setValue(trimmedValue, {
    //     emitEvent: false,
    //     emitModelToViewChange: false
    //   });
    // }

    // Dispatch input event to ensure any other listeners are notified
    const event = new Event('input', { bubbles: true });
    element.dispatchEvent(event);
  }
}