// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import { AmCommonCriteriaQueryService } from './amCommonCriteriaQuery.service';
import {AmCommonCriteriaDomain} from '../amCommonCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GetAuditCommonCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAuditCommonCriteriaListRequestDTO.model';

@Component({
	selector: 'am-common-criteria-query',
	templateUrl: './amCommonCriteriaQuery.html'
  })
export class AmCommonCriteriaQuery extends BaseComponentController implements OnInit, OnDestroy {
    amCommonCriteriaQueryService: AmCommonCriteriaQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmCommonCriteriaDomain;
    messageDialogBoxService: MessageDialogBoxService;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(amCommonCriteriaQueryService: AmCommonCriteriaQueryService, angularDataService: AngularDataService, 
        amCommonCriteriaDomain: AmCommonCriteriaDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("amCommonCriteriaQuery", angularDataService, uiRouter, amCommonCriteriaDomain, tipSharedService);
        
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

    queryData(){
        let params: GetAuditCommonCriteriaListRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "commonCritCode": this.domain.queryData.critCode || "",
            "description":    this.domain.queryData.critDesc || "",
            "rStatus":        this.domain.queryData.active ? 'A' : 'I',
            "usingChildren":  this.domain.queryData.usingChildren
        };
        this.amCommonCriteriaQueryService.getAmCommonCriteriaList( params ).subscribe( data => {
            if ( data.message ) {
                let message = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
             } else {
                 this.domain.setCurrentGridResults(data.auditCommonCriteriaList);
                 this.domain.setOriginalGridData(data.auditCommonCriteriaList);
                 this.domain.currentSelectedRecord = {};
                 this.domain.currentRecordIndex = -1;
                // for ( let row of this.domain.originalGridData ) {
                //     row.isInstTextRevised = 'F';
                // }
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);

            }
        } );
    }

}
