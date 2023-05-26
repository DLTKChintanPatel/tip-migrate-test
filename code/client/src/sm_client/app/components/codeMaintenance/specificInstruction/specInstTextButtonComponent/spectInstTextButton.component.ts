import { Component, Input } from "@angular/core";

@Component({
    selector: "spec-inst-button",
    templateUrl: "./specInstTextButton.html"
})
export class SpecInstTextButtonComponent {
    @Input() stringVal: string;
}