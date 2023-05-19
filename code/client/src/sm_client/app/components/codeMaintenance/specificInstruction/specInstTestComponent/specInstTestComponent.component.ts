import { Component, Input } from "@angular/core";

@Component({
    selector: "spec-inst-test-component",
    templateUrl: "./specInstTestComponent.html"
})
export class SpecInstTestComponent {
    @Input() type: string;
    @Input() label: string;

    textVal: string;
    numberVal: number;

    constructor() {
        
    }
}