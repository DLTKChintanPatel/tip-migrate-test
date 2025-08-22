// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AmCommonCriteriaQueryService } from './amCommonCriteriaQuery.service';
import {AmCommonCriteriaDomain} from '../amCommonCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GetAuditCommonCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAuditCommonCriteriaListRequestDTO.model';
import { AmCommonCriteriaCommonController } from '../amCommonCriteriaCommon.controller';
import { AmCommonCriteriaService } from '../amCommonCriteria.service';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'am-common-criteria-query',
	templateUrl: './amCommonCriteriaQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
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
        tipSharedService: TipSharedService, amCommonCriteriaService: AmCommonCriteriaService) {
        super("amCommonCriteriaQuery", angularDataService, navigationService, amCommonCriteriaDomain, tipSharedService, amCommonCriteriaService);
        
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
