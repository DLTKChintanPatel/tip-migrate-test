import { Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChTypeDomain } from "../chType.domain";
import { ChTypeService } from "../chType.service";
import { ChTypeCommonController } from "../chTypeCommon.controller";

@Component({
    selector: 'ch-type-ui-config',
    templateUrl: './chTypeUiConfig.html',
    standalone: false
})
export class ChTypeUiConfigComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(public chTypeService: ChTypeService, public domain: ChTypeDomain, public tipSharedService: TipSharedService) {
        super("chTypeUiConfig", domain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
