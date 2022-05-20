import { Directive, ElementRef, HostListener, Input } from "@angular/core";


@Directive({
    selector: '[capitalize]'
  })
  export class CapitalizeDirective {
      @Input() capitalize : boolean;
  
    constructor(private el: ElementRef) { }
  
    @HostListener('input', ['$event']) onInput($event) {
        if (this.capitalize) {
            this.capitalizeInput()
        }
    }
  
    private capitalizeInput() {
        if (this.el.nativeElement.value == undefined) {
            this.el.nativeElement.value = '';
        }
        this.el.nativeElement.value = this.el.nativeElement.value.toUpperCase();
    }
  }