/*
* This directives allows user to enter alphabets and prevent for other characters
* */
import { Directive, HostListener } from "@angular/core";


@Directive({
    selector: '[alphabetOnly]',
    standalone: false
})
export class AlphabetOnlyDirective {
    key: any;

    @HostListener('keydown', ['$event']) onKeydown(event: KeyboardEvent) {
        this.key = event.key;
        if (!(this.checkIfLetter(this.key))) {
            event.preventDefault();
        }
    }

    private checkIfLetter(char) {
        return /[a-zA-Z]/.test(char);
    }
}