import { Component, Input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import BaseComponentController from "../../baseComponent.controller";
import { SafeHtml } from "@angular/platform-browser";

@Component({
    selector: "spec-inst-with-no-data-segment",
    templateUrl: "./specInstWithNoDataSegment.html",
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class SpecInstWithNoDataSegmentComponent extends BaseComponentController {
    @Input() innerHtmlContent: string | SafeHtml;
    
    constructor(public tipSharedService: TipSharedService, router: Router) {
        super("specInstWithNoDataSegment", tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
    }

}// Missing CommonModule export
