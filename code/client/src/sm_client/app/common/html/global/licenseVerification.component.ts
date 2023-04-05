import { Component, Input } from "@angular/core";

@Component({
    selector: 'license-verification',
    templateUrl: 'licenseVerification.html',
})

export class LicenseVerification {
    @Input() scope: any;

    constructor() {

    }
}