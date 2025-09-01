'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NcEscalationQueryService } from './ncEscalationQuery.service';
import {NcEscalationDomain} from '../ncEscalation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { NonconformanceFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component';
import * as lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
	selector: 'nc-escalation-query',
	templateUrl: './ncEscalationQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        TipDateFieldComponent,
        NonconformanceFindFormComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ],
    
  })
export class NcEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcEscalationDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(NonconformanceFindFormComponent) nonconformanceFindFormComponent: NonconformanceFindFormComponent;
    ncNumberMRUValues: any[];

    constructor(private ncEscalationQueryService: NcEscalationQueryService, angularDataService: AngularDataService, ncEscalationDomain: NcEscalationDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("ncEscalationQuery", angularDataService, navigationService, ncEscalationDomain, tipSharedService);
        
        this.angularDataService = angularDataService;
        this.domain = ncEscalationDomain;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.ncNumberMRUValues = this.angularDataService.getMRUList("ncNumberMRU");
        this.domain.userData.selectedStatus = [ "NEW", "SPR", "WCA", "WPD", "WD", "WA", "WCL" ];
    }

    ngOnInit(): void {
        super.onInit();
        this.getNcTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNcTypeList() {
        if (!lodash.get(this.domain, 'ncTypeList.length')) {
            let request = {
                "businessUnit": this.userData.businessUnit
            };
            this.ncEscalationQueryService.getNcTypeListForCodeMaintenance(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message) {
                        this.router.navigate(['error'], { queryParams: { "data": data.message } });
                    } else {
                        this.domain.ncTypeList = data.ncTypeList;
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
        if (this.domain.userData.ncnumber) {
            this.angularDataService.addMRUEntry('ncNumberMRU', this.domain.userData.ncnumber);
        }
        let params = {
            "ncType":              this.domain.userData.ncType ? this.domain.userData.ncType : null,
            "ncnumber":            this.domain.userData.ncnumber ? this.domain.userData.ncnumber : null,
            "nextEscDate":         this.domain.userData.nextEscDate ? dateToFrmtDate(this.domain.userData.nextEscDate) : null,
            "businessUnit":        this.userData.businessUnit,
            "selectedNcStatus":    this.domain.userData.selectedStatus,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap,
        };
        this.ncEscalationQueryService.getNcListForEsca(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'ncEscalationList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.ncList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    selectAllOpenStatus() {
        if (!this.domain.allOpenStatusSelected) {
            this.domain.userData.selectedStatus = [ "NEW", "SPR", "WCA", "WPD", "WD", "WA", "WCL" ];
            this.domain.allOpenStatusSelected = true;
        } else {
            this.domain.userData.selectedStatus = [];
            this.domain.allOpenStatusSelected = false;
        }
    }

    openNcNumber() {
        this.nonconformanceFindFormComponent.showFindForm();
    }
     
    findFormOkClicked(rows) {
        this.domain.userData.ncnumber = rows[0].ncnumber;
    }
}
