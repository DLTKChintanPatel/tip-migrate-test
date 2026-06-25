'use strict';

import { Component, OnInit, OnDestroy, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { ApqEscalationQueryService } from './apqEscalationQuery.service';
import {ApqEscalationDomain} from '../apqEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ApqType } from 'src/sm_client/app/common/dataservice/domain/apqType.model';
import * as lodash from 'lodash';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { ApqListEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqListEscalationRequestDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'apq-escalation-query',
	templateUrl: './apqEscalationQuery.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class ApqEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    apqEscalationQueryService: ApqEscalationQueryService;
    angularDataService: AngularDataService;
    domain: ApqEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(apqEscalationQueryService: ApqEscalationQueryService, angularDataService: AngularDataService, 
        apqEscalationDomain: ApqEscalationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("apqEscalationQuery", angularDataService, navigationService, apqEscalationDomain, tipSharedService, router);
        
        this.apqEscalationQueryService = apqEscalationQueryService;
        this.angularDataService = angularDataService;
        this.domain = apqEscalationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.getAPQTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getAPQTypeList() {
        if (!this.domain.apqTypeList().length) {
            let TYPE_DESCRIPTION_SEPARATOR = " - ";
            let request: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.apqEscalationQueryService.getApqTypeListforCurrentBu(request)
                .subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let apqTypeList = data.apqTypeList ? data.apqTypeList : [];
                        apqTypeList.forEach(apqType => {
                            if (!lodash.isNull(apqType.typeDesc)) {
                                apqType.fullDesc = apqType.type + TYPE_DESCRIPTION_SEPARATOR + apqType.typeDesc;
                            } else {
                                apqType.fullDesc = apqType.type;
                            }
                        });
                        this.domain.apqTypeList.set(apqTypeList);
                    }
                });
        }
    }

    queryData(){
        if (this.domain.queryData.selectedStatus.length > 0) {
            this.domain.queriedData = this.domain.queryData;
            let params: ApqListEscalationRequestDTO = {
                "selectedAPQType":     this.domain.queryData.apqType ? this.domain.queryData.apqType : null,
                "apqNumber":           this.domain.queryData.apqNumber ? this.domain.queryData.apqNumber : null,
                "nextEscDate":         this.domain.queryData.nextEscDate ? dateToFrmtDate(this.domain.queryData.nextEscDate) : null,
                "businessUnit":        this.userData.businessUnit,
                "selectedAPQStatus":   this.domain.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.apqEscalationQueryService.getApqListForEscApq(params)
                .subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setOriginalGridData(data.apqList);
                        this.domain.setCurrentGridResults(data.apqList);
                        this.domain.currentSelectedRecord = {};
                        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                });
        } else {
            let warningMessage = this.getVariMessage('SELECT_AT_LEAST_ONE_STATUS');
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    selectAllOpenStatus() {
        if (!this.domain.allOpenStatusSelected) {
            this.domain.queryData.selectedStatus = [ "NEW", "WA", "WP", "WCL" ];
            this.domain.allOpenStatusSelected = true;
          
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.allOpenStatusSelected = false;
        }
    }

    getButtonText() {
        return this.domain.allOpenStatusSelected == false ?  this.lang().ALL_OPEN : this.lang().CLEAR;
    }

}
