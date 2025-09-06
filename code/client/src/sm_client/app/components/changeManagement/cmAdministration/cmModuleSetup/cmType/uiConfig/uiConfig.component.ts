import { RouterModule, Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";

@Component({
	selector: 'apq-type-ui-config',
    templateUrl: './uiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipZoomMemoFormComponent,
        LanguageOptionsComponent
    ],    
  })
export class CmTypeUiConfig extends CmTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(cmTypeService: CmTypeService, cmTypeDomain: CmTypeDomain, 
            navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("cmTypeUiConfig", cmTypeDomain, cmTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

