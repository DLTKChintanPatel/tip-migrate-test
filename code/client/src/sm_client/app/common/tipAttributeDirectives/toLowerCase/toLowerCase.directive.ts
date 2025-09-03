import { Directive, ElementRef, HostListener, Input } from "@angular/core";
import { NgControl } from "@angular/forms";
import * as lodash from 'lodash';

@Directive({
    selector: '[toLowerCase]',
    standalone: true
})
export class ToLowerCaseDirective {
    @Input() toLowerCase: boolean;

    constructor(private el: ElementRef, private control: NgControl) { }

    @HostListener('input', ['$event']) onInput($event) {
        if (this.toLowerCase) {
            this.lowerCaseInput();
        }
    }

    private lowerCaseInput() {
        if (this.el.nativeElement.value == undefined) {
            this.el.nativeElement.value = '';
        }
        let upper = lodash.toLower(this.el.nativeElement.value);
        this.control.control.setValue(upper);
    }
}