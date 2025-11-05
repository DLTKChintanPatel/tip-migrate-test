'use strict';
import { Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { ProcedureCodeQueryService } from './procedureCodeQuery.service';
import {ProcedureCodeDomain} from '../procedureCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'procedure-code-query',
	templateUrl: './procedureCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceComponent,
        FormsModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        CapitalizeDirective
    ]
})
export class ProcedureCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    procedureCodeQueryService: ProcedureCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProcedureCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(procedureCodeQueryService: ProcedureCodeQueryService, angularDataService: AngularDataService, 
        procedureCodeDomain: ProcedureCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("procedureCodeQuery", angularDataService, navigationService, procedureCodeDomain, tipSharedService, router);
        
        this.procedureCodeQueryService = procedureCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = procedureCodeDomain;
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
        let params = {
            "commRefNum":           this.domain.queryData.commRefNum,
            "commDesc":             this.domain.queryData.commDesc,
            "status":               this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "appliesToCalibration": this.domain.queryData.appliesToCalibration ? this.domain.queryData.appliesToCalibration == true ? "T" : "F" : this.domain.queryData.appliesToCalibration ==  false ? "F" : null,
            "appliesToPm":          this.domain.queryData.appliesToPm ? this.domain.queryData.appliesToPm == true ? "T" : "F" : this.domain.queryData.appliesToPm ==  false ? "F" : null,
            "queryLbu":             this.domain.queryData.usingChildren
        };
        this.angularDataService.listProcedureCode(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.gtCommCodeList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
        
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
