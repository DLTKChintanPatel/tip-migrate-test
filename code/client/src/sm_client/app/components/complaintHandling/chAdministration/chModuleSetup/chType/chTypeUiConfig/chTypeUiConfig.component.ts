import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChTypeDomain } from "../chType.domain";
import { ChTypeService } from "../chType.service";
import { ChTypeCommonController } from "../chTypeCommon.controller";
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
    selector: 'ch-type-ui-config',
    templateUrl: './chTypeUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ],    
})
export class ChTypeUiConfigComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(public chTypeService: ChTypeService, public domain: ChTypeDomain, public tipSharedService: TipSharedService, router: Router) {
        super("chTypeUiConfig", domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
