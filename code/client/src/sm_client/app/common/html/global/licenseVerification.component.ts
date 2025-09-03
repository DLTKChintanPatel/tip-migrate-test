import { Component, Input } from "@angular/core";
import { CommonModule } from '@angular/common';

@Component({
    selector: 'license-verification',
    templateUrl: 'licenseVerification.html',
    standalone: true;
    imports: [CommonModule]
})
export class LicenseVerificationComponent {
    @Input() scope: any;

    constructor() {

    }
}
