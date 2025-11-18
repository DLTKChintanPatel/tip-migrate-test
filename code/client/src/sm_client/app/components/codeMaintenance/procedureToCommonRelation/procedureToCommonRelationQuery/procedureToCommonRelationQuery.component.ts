'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProcedureToCommonRelationQueryService } from './procedureToCommonRelationQuery.service';
import {ProcedureToCommonRelationDomain} from '../procedureToCommonRelation.domain';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GtCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCodeRequestDTO.model';
import * as lodash from 'lodash';
import { ProcedureCodeFindFormComponent, ProcedureCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component';
import { ProcedureToCommonRelationCommonController } from '../procedureToCommonRelationCommon.controller';
import { ProcedureToCommonRelationService } from '../procedureToCommonRelation.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'procedure-to-common-relation-query',
	templateUrl: './procedureToCommonRelationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    ProcedureCodeFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    CapitalizeDirective
  ]
  })
export class ProcedureToCommonRelationQuery extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy {
    procedureToCommonRelationQueryService: ProcedureToCommonRelationQueryService;
    angularDataService: AngularDataService;
    domain: ProcedureToCommonRelationDomain;
    
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    procedureCodeFindForm = new LazyLoadedChildHelper<ProcedureCodeFindFormComponent>();
    @ViewChild(ProcedureCodeFindFormComponent) set workOrderFindFormInit(element: ProcedureCodeFindFormComponent) {
        this.procedureCodeFindForm.componentSetter(element);
    }
    constructor(procedureToCommonRelationQueryService: ProcedureToCommonRelationQueryService, procedureToCommonRelationService : ProcedureToCommonRelationService,
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super("procedureToCommonRelationQuery", procedureToCommonRelationService, procedureToCommonRelationDomain, tipSharedService, router);
        
        this.procedureToCommonRelationQueryService = procedureToCommonRelationQueryService;
        this.domain = procedureToCommonRelationDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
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

    openProcedureCodeFindForm() {
        this.procedureCodeFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    findFormOkClicked(rows: ProcedureCodeFindFormEvent) {
        this.domain.queryData.commRefNum = rows[0].commRefNum;
        this.domain.queryData.commDesc = rows[0].commDesc;
    }

}
