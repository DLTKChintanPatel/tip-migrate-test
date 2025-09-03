import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";

@Component({
    selector: 'apq-type-ui-config',
    templateUrl: './uiConfig.html',
    standalone: false
})
export class CmTypeUiConfig extends CmTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(cmTypeService: CmTypeService, cmTypeDomain: CmTypeDomain, 
            uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("cmTypeUiConfig", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

