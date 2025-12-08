'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AmCommonCriteriaQueryService } from './amCommonCriteriaQuery.service';
import {AmCommonCriteriaDomain} from '../amCommonCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS} from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AmCommonCriteriaCommonController } from '../amCommonCriteriaCommon.controller';
import { AmCommonCriteriaService } from '../amCommonCriteria.service';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
	selector: 'am-common-criteria-query',
	templateUrl: './amCommonCriteriaQuery.html',
    standalone: true,
    imports: [
        FormsModule, 
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryComponent, 
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class AmCommonCriteriaQuery extends AmCommonCriteriaCommonController implements OnInit, OnDestroy {
    amCommonCriteriaQueryService: AmCommonCriteriaQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmCommonCriteriaDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(amCommonCriteriaQueryService: AmCommonCriteriaQueryService, angularDataService: AngularDataService, 
        amCommonCriteriaDomain: AmCommonCriteriaDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService,
        tipSharedService: TipSharedService, amCommonCriteriaService: AmCommonCriteriaService, router: Router) {
        super("amCommonCriteriaQuery", angularDataService, navigationService, amCommonCriteriaDomain, tipSharedService, amCommonCriteriaService, router);
        
        this.amCommonCriteriaQueryService = amCommonCriteriaQueryService;
        this.angularDataService = angularDataService;
        this.domain = amCommonCriteriaDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        this.getCommonCriteriaList(false).then(critList => {
            if(!listNullOrEmpty(critList)) {
                this.domain.setCurrentGridResults(critList);
                this.domain.setOriginalGridData(critList);
                this.domain.currentSelectedRecord = {};
                this.domain.currentRecordIndex = -1;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        })
        
    }

}
