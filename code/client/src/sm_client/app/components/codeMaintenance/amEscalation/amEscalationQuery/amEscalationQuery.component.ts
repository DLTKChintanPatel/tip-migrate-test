// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AmEscalationQueryService } from './amEscalationQuery.service';
import {AmEscalationDomain} from '../amEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AuditTypeFindFormComponent, AuditTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/auditTypeFindForm/auditTypeFindForm.component';
// TODO: Fix hlog import - import $log from "hlog";
import { AmEscalationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amEscalationListRequestDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'am-escalation-query',
	templateUrl: './amEscalationQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        AuditTypeFindFormComponent
    ]
})
export class AmEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    amEscalationQueryService: AmEscalationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    @ViewChild(AuditTypeFindFormComponent) auditTypeFindFormComponent: AuditTypeFindFormComponent;

    constructor(amEscalationQueryService: AmEscalationQueryService, angularDataService: AngularDataService, 
        amEscalationDomain: AmEscalationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("amEscalationQuery", angularDataService, navigationService, amEscalationDomain, tipSharedService);
        
        this.amEscalationQueryService = amEscalationQueryService;
        this.angularDataService = angularDataService;
        this.domain = amEscalationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onValueChanged(date) {
        return date;
    }

    queryData(){
        if (this.domain.isRecordEdited()) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params: AmEscalationListRequestDTO = {
            businessUnit: this.userData.businessUnit,
            auditType: this.domain.queryData.auditTypeQuery,
            amsn: this.domain.queryData.sequenceQuery,
            fromDate: this.domain.queryData.fromQuery,
            toDate: this.domain.queryData.toQuery,
            supplierSiteCodeMap: this.userData.supplierSiteCodeMap
        };

        this.amEscalationQueryService.getAmEscalations(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getAmEscalations results: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                if(data.escRecords && data.escRecords.length) {
                    this.domain.setCurrentGridResults(data.escRecords)
                    this.domain.setOriginalGridData(data.escRecords);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                } else {
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                }
                if (data.maxExceeded) {
                    let warningMessage = this.vari[0].RESULT_EXCEEDED_MAX_RECORD_COUNT;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);             
            }
        });
    }

    openAuditTypeFind() {
        this.auditTypeFindFormComponent.showFindForm();
    }

    auditTypeFindFormGridClickOK(rows: AuditTypeFindFormEvent) {
        this.domain.queryData.auditTypeQuery = rows[0].auditTypeCode;

    }

}
