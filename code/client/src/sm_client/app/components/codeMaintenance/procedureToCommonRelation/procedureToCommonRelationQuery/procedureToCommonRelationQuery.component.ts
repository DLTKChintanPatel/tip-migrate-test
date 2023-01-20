// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { ProcedureToCommonRelationQueryService } from './procedureToCommonRelationQuery.service';
import {ProcedureToCommonRelationDomain} from '../procedureToCommonRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GtCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCodeRequestDTO.model';
import lodash from 'lodash';
import { ProcedureCodeFindFormComponent, ProcedureCodeFindFormEvent } from '../../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component';
import { ProcedureToCommonRelationCommonController } from '../procedureToCommonRelationCommon.controller';
import { ProcedureToCommonRelationService } from '../procedureToCommonRelation.service';

@Component({
	selector: 'procedure-to-common-relation-query',
	templateUrl: './procedureToCommonRelationQuery.html'
  })
export class ProcedureToCommonRelationQuery extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy {
    procedureToCommonRelationQueryService: ProcedureToCommonRelationQueryService;
    dataService: DataService;
    vari: any[];
    domain: ProcedureToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ProcedureCodeFindFormComponent) procedureCodeFindFormComponent: ProcedureCodeFindFormComponent;
    constructor(procedureToCommonRelationQueryService: ProcedureToCommonRelationQueryService, procedureToCommonRelationService : ProcedureToCommonRelationService, dataService: DataService, 
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("procedureToCommonRelationQuery", procedureToCommonRelationService, dataService, uiRouter, procedureToCommonRelationDomain, tipSharedService);
        
        this.procedureToCommonRelationQueryService = procedureToCommonRelationQueryService;
        this.dataService = dataService;
        this.domain = procedureToCommonRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // Add your query logic here

        // Use following method to navigate to list tab
        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }


    queryProcedureCode() {
        let params: GtCommCodeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "commRefNum":  this.domain.queryData.commRefNum,
        };
        this.procedureToCommonRelationQueryService.listProcedureCode(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'gtCommCodeList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
    // queryProgram() {
    //     // if (this.queryData.commRefNum == undefined) {
    //     let params = {
    //         // deptNumber: this.queryData.programCode,
    //         // businessUnit: "ERP"
    //         ...this.domain.queryData,
    //         "businessUnit": this.userData.businessUnit,
    //         "status":       "A",
    //     };
    //     this.dataService.listProcedureCode(params)
    //         .then(data => {
    //             $log.info('listProcedureCode: ', data);
    //             if (data.data.message) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element('#generalProgramWarningModal').modal('show');
    //             } else {
    //                 this.domain.programCodeList = data.data.gtCommCodeList;
    //                 this.domain.selectedProgram = null;
    //                 this.domain.selectedProgramIndex = -1;
    //                 this.domain.gridSettings = {};
    //                 this.navigateToListTab();
    //             }
    //         });

    //     // } else {
    //     //     this.domain.programCodeList = this.QueryListData;
    //     //     this.domain.selectedProgram = null;
    //     //     this.navigateToListTab();
    //     // }
    // }
    openProcedureCodeFindForm() {
        this.procedureCodeFindFormComponent.showFindForm(false);
    }

    findFormOkClicked(rows: ProcedureCodeFindFormEvent) {
        this.domain.queryData.commRefNum = rows[0].commRefNum;
        this.domain.queryData.commDesc = rows[0].commDesc;
    }
    // navigateToListTab() {
    //     this.$state.go('app.proceduretocommonrelation.proceduretocommonrelationlist');
    // }

}
