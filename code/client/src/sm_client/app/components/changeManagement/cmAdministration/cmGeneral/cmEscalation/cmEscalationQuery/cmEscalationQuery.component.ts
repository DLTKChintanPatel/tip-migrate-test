'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CmEscalationQueryService } from './cmEscalationQuery.service';
import {CmEscalationDomain} from '../cmEscalation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
	selector: 'cm-escalation-query',
	templateUrl: './cmEscalationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ],
    
  })
export class CmEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: CmEscalationDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(private cmEscalationQueryService: CmEscalationQueryService, angularDataService: AngularDataService, cmEscalationDomain: CmEscalationDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("cmEscalationQuery", angularDataService, navigationService, cmEscalationDomain, tipSharedService);
        
        this.angularDataService = angularDataService;
        this.domain = cmEscalationDomain;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.domain.userData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
    }

    ngOnInit(): void {
        super.onInit();
        this.getCmTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getfullDescription(item: CmType) {
        return item.type + (item.typeDesc ? ' - ' + item.typeDesc : "");
    }

    getCmTypeList() {
        if (!lodash.get(this.domain, 'cmTypeList.length')) {
            let request = {
                "businessUnit": this.userData.businessUnit
            };
            this.cmEscalationQueryService.getCmTypeListforCurrentBu(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message) {
                        this.router.navigate(['error'], { queryParams: { "data": data.message } });
                    } else {
                        this.domain.cmTypeList = data.cmTypeList ? data.cmTypeList : [];
                    }
                });
        }
    }

    queryData(){
        if (!this.domain.userData.selectedStatus) {
            let warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "selectedCMType":      this.domain.userData.cmType ? this.domain.userData.cmType : null,
            "cmNumber":            this.domain.userData.cmNumber ? this.domain.userData.cmNumber : null,
            "nextEscDate":         this.domain.userData.nextEscDate ? dateToFrmtDate(this.domain.userData.nextEscDate) : null,
            "businessUnit":        this.userData.businessUnit,
            "selectedCMStatus":    this.domain.userData.selectedStatus,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };
        this.cmEscalationQueryService.getCmListForEscCm(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'cmEscalationList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.cmList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    selectAllOpenStatus() {
        if (!this.domain.allOpenStatusSelected) {
            this.domain.userData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
            this.domain.allOpenStatusSelected = true;
        } else {
            this.domain.userData.selectedStatus = [];
            this.domain.allOpenStatusSelected = false;
        }
    }
}
