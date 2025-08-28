// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ChEscalationQueryService } from './chEscalationQuery.service';
import {ChEscalationDomain} from '../chEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
// TODO: Fix hlog import - import $log from "hlog";
import { ComplaintFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/complaintFindForm/complaintFindForm.component';
import { ChType } from 'src/sm_client/app/common/dataservice/domain/ChType.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'ch-escalation-query',
	templateUrl: './chEscalationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    ComplaintFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ]
  })
export class ChEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    chEscalationQueryService: ChEscalationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ChEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    chNumberMRUList: string[];
    toggleBtn: string;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ComplaintFindFormComponent) complaintFindFormComponent: ComplaintFindFormComponent;

    constructor(chEscalationQueryService: ChEscalationQueryService, angularDataService: AngularDataService, 
        chEscalationDomain: ChEscalationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("chEscalationQuery", angularDataService, navigationService, chEscalationDomain, tipSharedService);
        
        this.chEscalationQueryService = chEscalationQueryService;
        this.angularDataService = angularDataService;
        this.domain = chEscalationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        // this.chNumberMRUList = this.angularDataService.getMRUList("chNumberMRU");
        this.chNumberMRUList = this.chEscalationQueryService.getMRUList("chNumberMRU", angularDataService);

    }

    ngOnInit(): void {
        super.onInit();
        this.loadChType();
        if(!this.tipSharedService.stateInfoService.getPreviousState().includes("chescalation")) {
            this.domain.queryData.allOpenStatusSelected = false;
            this.selectAllOpenStatus();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadChType() {
        if (this.domain.loadChType) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };

            this.chEscalationQueryService.getChTypeList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.chTypeList = data.chTypeList;
                    this.domain.chTypeList.sort((a, b) => (a.chType > b.chType) ? 1 : -1);
                }
            });
            this.domain.loadChType = false;
        }
    }

    chTypeModified(chType) {
        let selectedChType = this.domain.chTypeList.find(item => item.chType == chType);
        if (selectedChType != null && selectedChType.typeDesc) {
            this.domain.queryData.typeDesc = selectedChType.typeDesc;
        }
    }

    dateChanged(dateField) {
        if (this.domain.queryData.nextEscDateFrom && this.domain.queryData.nextEscDateTo && this.domain.queryData.nextEscDateFrom > this.domain.queryData.nextEscDateTo) {
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                this.domain.queryData[dateField] = null;
            });
        }
    }

    getfullDescription(item: ChType) {
        return item.chType + (item.typeDesc ? ' - ' + item.typeDesc : "");
    }

    selectAllOpenStatus() {
        if (!this.domain.queryData.allOpenStatusSelected) {
            this.domain.queryData.selectedStatus = [ "NEW", "WE", "WCA", "WA", "WCL" ];
            this.domain.queryData.allOpenStatusSelected = true;
            this.domain.showClear = true;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.queryData.allOpenStatusSelected = false;
            this.domain.showClear = false;
        }
    }

    getButtonText() {
        return this.domain.showClear == true ? this.vari[0].CLEAR : this.vari[0].ALL_OPEN;
    }

    queryData(){
        if (this.domain.queryData.selectedStatus == null || this.domain.queryData.selectedStatus.length == 0) {
            let warningMessage = this.vari[0].YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING ? this.vari[0].YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING : 'YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        } else {
            if (this.domain.queryData.chnumber) {
                this.chEscalationQueryService.addMRUEntry('chNumberMRU', this.domain.queryData.chnumber, this.angularDataService);
            }
            let params = {
                "chType":           this.domain.queryData.chType,
                "chnumber":         this.domain.queryData.chnumber,
                "nextEscDateFrom":  this.domain.queryData.nextEscDateFrom,
                "nextEscDateTo":    this.domain.queryData.nextEscDateTo,
                "selectedChStatus": this.domain.queryData.selectedStatus,
                "businessUnit":     this.userData.businessUnit
            };
            this.chEscalationQueryService.getChEscalationList(params)
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info('chEscalationList: ', data);
                    if ( data.message ) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let modifiedData = data.escalationList.map(item => {
                            item.nextEscDateObject = item.nextEscDate ? new Date(item.nextEscDate) : null;
                            return item;
                        });
                        this.domain.setOriginalGridData(modifiedData);
                        this.domain.setCurrentGridResults(modifiedData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);

                    }
                } );
        }
    }

    openComplaintFind() {
        this.complaintFindFormComponent.showFindForm();
    }

    complaintFindFormGridClickOK(rows) {
        this.domain.queryData.chnumber = rows[0].chnumber;

    }
}
