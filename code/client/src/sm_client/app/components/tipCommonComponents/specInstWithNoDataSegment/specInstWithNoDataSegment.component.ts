import { Component, Input } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";

@Component({
    selector: "spec-inst-with-no-data-segment",
    templateUrl: "./specInstWithNoDataSegment.html"
})
export class SpecInstWithNoDataSegmentComponent extends BaseComponentController {
    @Input() innerHtmlContent: string;
    
    constructor(public tipSharedService: TipSharedService) {
        super("specInstWithNoDataSegment", tipSharedService.angularDataService, tipSharedService.uiRouter, null, tipSharedService);
    }

}