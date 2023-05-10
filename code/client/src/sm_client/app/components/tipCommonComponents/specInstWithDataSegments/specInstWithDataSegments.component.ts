import { Component, Input, QueryList, ViewChildren } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { SfeTipQaUiElement } from "../../shopFloorExecution/shopFloorExecution.types";
import $log from 'hlog';
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";

@Component({
    selector: "spec-inst-with-data-segments",
    templateUrl: "/specInstWithDataSegments.html"
})
export class SpecInstWithDataSegmentsComponent extends BaseComponentController {

    @Input() customElementList: SfeTipQaUiElement[];
    @Input() screenName: string;
    @Input() parentScope: any;

    @ViewChildren("customDataCalcInstGrid") customDataCalInstDataGrids: QueryList<GridComponent>;
    @ViewChildren("sfeTimeLapseInstGrid") sfeTimeLapseInstDataGrids: QueryList<GridComponent>;


    constructor(public tipSharedService: TipSharedService) {
        super("specInstWithDataSegments", tipSharedService.angularDataService, tipSharedService.uiRouter, null, tipSharedService);
    }

    ngOnInit() {
        $log.info("spec inst with data segments, customElementList: " + this.customElementList);
    }

}