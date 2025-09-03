import { Directive, ElementRef, HostListener, Input } from "@angular/core";
import { NgControl } from "@angular/forms";
import * as lodash from 'lodash';

@Directive({
    selector: '[capitalize]',
    standalone: true
})
export class CapitalizeDirective {
    @Input() capitalize: boolean;

    constructor(private el: ElementRef, private control: NgControl) { }

    @HostListener('input', ['$event']) onInput($event) {
        if (this.capitalize) {
            this.capitalizeInput();
        }
    }

    private capitalizeInput() {
        if (this.el.nativeElement.value == undefined) {
            this.el.nativeElement.value = '';
        }
        let start=this.el.nativeElement.selectionStart;
        let end = this.el.nativeElement.selectionEnd;
        let upper = lodash.toUpper(this.el.nativeElement.value);
        this.control.control.setValue(upper);
        this.el.nativeElement.setSelectionRange(start,end);
    }
}