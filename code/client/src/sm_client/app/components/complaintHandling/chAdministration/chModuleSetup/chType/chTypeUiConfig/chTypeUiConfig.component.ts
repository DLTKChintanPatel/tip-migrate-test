import { Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChTypeDomain } from "../chType.domain";
import { ChTypeService } from "../chType.service";
import { chTypeCommonController } from "../chTypeCommon.controller";

@Component({
    selector: 'ch-type-ui-config',
    templateUrl: './chTypeUiConfig.html'
})
export class ChTypeUiConfigComponent extends chTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(public chTypeService: ChTypeService, public chTypeDomain: ChTypeDomain, public tipSharedService: TipSharedService) {
        super("chTypeUiConfig", chTypeDomain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}