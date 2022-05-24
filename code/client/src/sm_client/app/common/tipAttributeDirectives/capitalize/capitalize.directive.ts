import { Directive, ElementRef, HostListener, Input } from "@angular/core";
import { NgControl } from "@angular/forms";
import lodash from 'lodash';

@Directive({
    selector: '[capitalize]'
  })
  export class CapitalizeDirective {
      @Input() capitalize : boolean;
  
    constructor(private el: ElementRef, private control : NgControl) { }
  
    @HostListener('input', ['$event']) onInput($event) {
        if (this.capitalize) {
            this.capitalizeInput()
        }
    }
  
    private capitalizeInput() {
        if (this.el.nativeElement.value == undefined) {
            this.el.nativeElement.value = '';
        }
        let upper = lodash.toUpper(this.el.nativeElement.value);
        this.control.control.setValue(upper);
    }
  }