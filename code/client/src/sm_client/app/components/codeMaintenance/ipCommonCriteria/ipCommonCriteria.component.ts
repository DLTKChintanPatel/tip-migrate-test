import { RouterModule, Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { IpCommonCriteriaDomain } from "./ipCommonCriteria.domain";
import { IpCommonCriteriaService } from "./ipCommonCriteria.service";
import { IpCommonCriteriaController } from "./ipCommonCriteriaController";
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'ip-common-criteria',
    templateUrl: './ipCommonCriteria.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CapitalizeDirective
    ]
})
export class IpCommonCriteria extends IpCommonCriteriaController implements OnInit, OnDestroy {

    ipCommonCriteriaService: IpCommonCriteriaService;
    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    tipSharedService: TipSharedService;

    constructor(ipCommonCriteriaService: IpCommonCriteriaService, angularDataService: AngularDataService,
        ipCommonCriteriaDomain: IpCommonCriteriaDomain,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("ipCommonCriteria",angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService, router);
        
        this.ipCommonCriteriaService = ipCommonCriteriaService;

        this.ipCommonCriteriaDomain.requiredToolsList = [];
        this.ipCommonCriteriaDomain.requiredToolChanged = false;
        this.ipCommonCriteriaDomain.allAttachmentBarComponents = [];

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
