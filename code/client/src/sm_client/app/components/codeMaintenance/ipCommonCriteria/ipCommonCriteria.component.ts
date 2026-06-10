import { RouterModule, Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from "@angular/core";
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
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

        this.ipCommonCriteriaDomain.setRequiredToolsList([]);
        this.ipCommonCriteriaDomain.setRequiredToolChanged(false);
        this.ipCommonCriteriaDomain.setAllAttachmentBarComponents([]);

        

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
