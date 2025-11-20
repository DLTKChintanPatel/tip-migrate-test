'use strict';

import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DmEscalationQueryService } from './dmEscalationQuery.service';
import {DmEscalationDomain} from '../dmEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import * as lodash from 'lodash';
import moment from 'moment';
import { DmNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dmNumberFindForm/dmNumberFindForm.component';
import { DmTypeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dmTypeFindForm/dmTypeFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'dm-escalation-query',
	templateUrl: './dmEscalationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    DmNumberFindFormComponent,
    DmTypeFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipInfoDrilldownComponent,
    TipAttributeDirectivesModule
  ]
  })
export class DmEscalationQuery extends BaseComponentController {
    dmEscalationQueryService: DmEscalationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DmEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    dmNumberMRUValues: string[];
    
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(DmNumberFindFormComponent) dmNumberFindFormComponent: DmNumberFindFormComponent;
    @ViewChild(DmTypeFindFormComponent) dmTypeFindFormComponent: DmTypeFindFormComponent;

    constructor(dmEscalationQueryService: DmEscalationQueryService, angularDataService: AngularDataService, 
        dmEscalationDomain: DmEscalationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmEscalationQuery", angularDataService, navigationService, dmEscalationDomain, tipSharedService, router);
        
        this.dmEscalationQueryService = dmEscalationQueryService;
        this.angularDataService = angularDataService;
        this.domain = dmEscalationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.dmNumberMRUValues = this.dmEscalationQueryService.getMRUList("dmNumberMRU", angularDataService);

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.selectedStatus && this.domain.queryData.selectedStatus.length) {
            let nextEscDateFrom = lodash.cloneDeep(this.domain.queryData.nextEscDateFrom);
            let nextEscDateTo = lodash.cloneDeep(this.domain.queryData.nextEscDateTo);

            if (nextEscDateFrom && !nextEscDateTo) {
                nextEscDateTo = nextEscDateFrom;
            } else if (!nextEscDateFrom && nextEscDateTo) {
                nextEscDateFrom = nextEscDateTo;
            }

            nextEscDateTo = nextEscDateTo ? moment(new Date(nextEscDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

            if (this.domain.queryData.dmsn) {
                this.dmEscalationQueryService.addMRUEntry('dmNumberMRU', this.domain.queryData.dmsn, this.angularDataService);
            }
            let params = {
                "dmTypeCode":          this.domain.queryData.dmTypeCode ? this.domain.queryData.dmTypeCode : null,
                "dmsn":                this.domain.queryData.dmsn ? this.domain.queryData.dmsn : null,
                "nextEscDateFrom":     nextEscDateFrom,
                "nextEscDateTo":       nextEscDateTo,
                "businessUnit":        this.userData.businessUnit,
                "dmStatusList":        this.domain.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.dmEscalationQueryService.getDmEscalationList(params)
                .subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.currentRecordIndex = 0;
                        this.domain.setOriginalGridData(data.dmDocumentList);
                        this.domain.setCurrentGridResults(data.dmDocumentList);
                        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                });
        } else {
            let warningMessage = "YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    selectAllOpenStatus() {
        if (this.domain.toggleBtn == 1) {
            this.domain.queryData.selectedStatus = [ "WE", "WA", "WR", "REL" ];
            this.domain.toggleBtn = 0;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.toggleBtn = 1;
        }
    }

    dateChanged(dateField) {
        if (this.domain.queryData.nextEscDateFrom && this.domain.queryData.nextEscDateTo && this.domain.queryData.nextEscDateFrom > this.domain.queryData.nextEscDateTo) {
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                this.domain.queryData[dateField] = null;
            });
        }
    }

    clearQueryData() {
        this.domain.queryData = {};
        this.domain.toggleBtn = 1;
    }

    openDmNumberFindForm() {
        this.dmNumberFindFormComponent.showFindForm();
    }

    dmNumberFindFormGridClickOK(rows) {
        this.domain.queryData.dmsn = rows[0].dmsn;
    }

    openDmTypeFindForm() {
        this.dmTypeFindFormComponent.showFindForm();
    }

    dmTypeFindFormGridClickOK(rows) {
        this.domain.queryData.dmTypeCode = rows[0].dmTypeCode;
    }

}
