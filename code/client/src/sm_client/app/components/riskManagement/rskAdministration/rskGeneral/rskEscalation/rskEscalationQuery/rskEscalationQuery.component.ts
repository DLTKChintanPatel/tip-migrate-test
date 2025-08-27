// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RskEscalationQueryService } from './rskEscalationQuery.service';
import {RskEscalationDomain} from '../rskEscalation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { RskType } from 'src/sm_client/app/common/dataservice/domain/rskType.model';
import { RskListForEscRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskListForEscRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';

import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { DateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/dateField/dateField.component';

@Component({
	selector: 'rsk-escalation-query',
	templateUrl: './rskEscalationQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        DateFieldComponent
    ]
})
export class RskEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    rskEscalationQueryService: RskEscalationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RskEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    
    rskTypeList?: RskType[];
    allOpenStatusSelected?: boolean = true;
    toggleBtn?: string;
    constructor(rskEscalationQueryService: RskEscalationQueryService, angularDataService: AngularDataService, 
        rskEscalationDomain: RskEscalationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("rskEscalationQuery", angularDataService, navigationService, rskEscalationDomain, tipSharedService);
        
        this.rskEscalationQueryService = rskEscalationQueryService;
        this.angularDataService = angularDataService;
        this.domain = rskEscalationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.toggleBtn = this.vari[0].CLEAR;
        this.domain.queryData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
        this.getRSKTypeList();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "QUERY_TAB_CLEAR_CLICKED", () => {
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.selectedStatus) {
            let params : RskListForEscRequestDTO = {
                selectedRSKType:     this.domain.queryData.rskType ? this.domain.queryData.rskType : null,
                rskNumber:           this.domain.queryData.rskNumber ? this.domain.queryData.rskNumber : null,
                nextEscDate:         this.domain.queryData.nextEscDate ? dateToFrmtDate(this.domain.queryData.nextEscDate) : null,
                businessUnit:        this.userData.businessUnit,
                selectedRSKStatus:   this.domain.queryData.selectedStatus,
                supplierSiteCodeMap: this.userData.supplierSiteCodeMap
            };
            this.rskEscalationQueryService.getRskListForEscRsk(params)
                .subscribe(data => {
                    if (data?.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let modifiedData = data.rskList.map(item => {
                            item.nextEscDateObject = item.nextEscDate ? new Date(item.nextEscDate) : null;
                            return item;
                        });
                        this.domain.originalGridData = modifiedData;
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                });
        } else {
            let warningMessage = this.getVariMessage('SELECT_AT_LEAST_ONE_STATUS');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    getRSKTypeList() {
        let TYPE_DESCRIPTION_SEPARATOR = " - ";
        let request : BaseRequestDTO = {
            businessUnit: this.userData.businessUnit
        };
        this.rskEscalationQueryService.getRskTypeListforCurrentBu(request)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskTypeList = data.rskTypeList ? data.rskTypeList : [];
                    this.rskTypeList.forEach(rskType => {
                        if (!this.isNullOrEmptyZeroAsNotNull(rskType.typeDesc)) {
                            rskType.fullDesc = rskType.type + TYPE_DESCRIPTION_SEPARATOR + rskType.typeDesc;
                        } else {
                            rskType.fullDesc = rskType.type;
                        }
                    });
                }
            });
    }

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.domain.queryData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.domain.queryData.selectedStatus = undefined;
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

}
