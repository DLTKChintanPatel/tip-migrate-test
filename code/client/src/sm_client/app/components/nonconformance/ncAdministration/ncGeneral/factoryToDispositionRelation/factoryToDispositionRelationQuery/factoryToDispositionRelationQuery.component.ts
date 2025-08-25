// LINT_TAG 105178F06285FFBB20BCAE0AB8FBC4058C7303B04D798FA00EA8B9A54C7E7882
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../../../../../components/common/enums-angular';
import { FactoryToDispositionRelationCommonController } from '../factoryToDispositionRelationCommon.controller';
import { FactoryToDispositionRelationQueryService } from './factoryToDispositionRelationQuery.svc';
import { FactoryToDispositionRelationDomain } from '../factoryToDispositionRelation.domain';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { FactoryToDispositionRelationService } from '../factoryToDispositionRelation.svc';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
@Component({
	selector:    'factory-to-disposition-relation-query',
	templateUrl: './factoryToDispositionRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, FactoryFindFormComponent],
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    
})

export class FactoryToDispositionRelationQuery extends FactoryToDispositionRelationCommonController implements OnInit, OnDestroy {
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;
    factoryToDispositionRelationQueryService: FactoryToDispositionRelationQueryService;
    domain: FactoryToDispositionRelationDomain;

    constructor(factoryToDispositionRelationQueryService: FactoryToDispositionRelationQueryService, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, factoryToDispositionRelationService: FactoryToDispositionRelationService, tipSharedService: TipSharedService) {
        super('factoryToDispositionRelationQuery', factoryToDispositionRelationDomain, factoryToDispositionRelationService, tipSharedService);
        this.domain = factoryToDispositionRelationDomain;
        this.factoryToDispositionRelationQueryService = factoryToDispositionRelationQueryService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryFactory() {
        let params: FactoryListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "factoryCode":  this.domain.queryData.factoryCode ? this.domain.queryData.factoryCode.toUpperCase() : "",
            "factoryDesc":  this.domain.queryData.factoryDesc ? this.domain.queryData.factoryDesc : "",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.factoryToDispositionRelationQueryService.getNcFactoryList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('FactoryList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.factoryList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openFactoryFindForm() {
        this.factoryFindFormComponent.showFindForm();
    }

    findFormOkClicked(selectedRows: FactoryFindFormEvent) {
        this.domain.queryData.factoryCode = selectedRows[0].factoryCode;
    }
}// Missing CommonModule export
