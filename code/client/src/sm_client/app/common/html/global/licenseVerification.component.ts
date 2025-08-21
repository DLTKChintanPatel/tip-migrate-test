import { Component, Input } from "@angular/core";

@Component({
    selector: 'license-verification',
    templateUrl: 'licenseVerification.html',
    standalone: false
})

export class LicenseVerificationComponent {
    @Input() scope: any;

    constructor() {

    }
}// Missing CommonModule export
