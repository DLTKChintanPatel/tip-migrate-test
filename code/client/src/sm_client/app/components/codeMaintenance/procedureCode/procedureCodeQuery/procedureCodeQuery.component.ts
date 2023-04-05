// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import { ProcedureCodeQueryService } from './procedureCodeQuery.service';
import {ProcedureCodeDomain} from '../procedureCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';

@Component({
	selector: 'procedure-code-query',
	templateUrl: './procedureCodeQuery.html'
  })
export class ProcedureCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    procedureCodeQueryService: ProcedureCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProcedureCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    angularDataService: AngularDataService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(procedureCodeQueryService: ProcedureCodeQueryService, angularDataService: AngularDataService, 
        procedureCodeDomain: ProcedureCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService,angularDataService: AngularDataService) {
        super("procedureCodeQuery", angularDataService, uiRouter, procedureCodeDomain, tipSharedService);
        
        this.procedureCodeQueryService = procedureCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = procedureCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.angularDataService = angularDataService;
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
