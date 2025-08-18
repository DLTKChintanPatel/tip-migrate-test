import { Component, OnDestroy, OnInit } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../../../../../services/navigation.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";

@Component({
	selector: 'apq-type-ui-config',
    templateUrl: './uiConfig.html'
  })
export class CmTypeUiConfig extends CmTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(cmTypeService: CmTypeService, cmTypeDomain: CmTypeDomain, 
            navigationService: NavigationService, tipSharedService: TipSharedService) {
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

