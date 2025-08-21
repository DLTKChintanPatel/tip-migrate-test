import { Component, Input } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { SafeHtml } from "@angular/platform-browser";

@Component({
    selector: "spec-inst-with-no-data-segment",
    templateUrl: "./specInstWithNoDataSegment.html",
    standalone: false
})
export class SpecInstWithNoDataSegmentComponent extends BaseComponentController {
    @Input() innerHtmlContent: string | SafeHtml;
    
    constructor(public tipSharedService: TipSharedService) {
        super("specInstWithNoDataSegment", tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService);
    }

}// Missing CommonModule export
