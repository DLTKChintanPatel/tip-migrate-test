// LINT_TAG 105178F06285FFBB20BCAE0AB8FBC4058C7303B04D798FA00EA8B9A54C7E7882
'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../../../../../components/common/enums-angular';
import { FactoryToDispositionRelationCommonController } from '../factoryToDispositionRelationCommon.controller';
import { FactoryToDispositionRelationQueryService } from './factoryToDispositionRelationQuery.svc';
import { FactoryToDispositionRelationDomain } from '../factoryToDispositionRelation.domain';
import { GenericCodeMaintenanceQueryComponent } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { FactoryToDispositionRelationService } from '../factoryToDispositionRelation.svc';

@Component({
	selector:    'factory-to-disposition-relation-query',
	templateUrl: './factoryToDispositionRelationQuery.html'
})

export class FactoryToDispositionRelationQuery extends FactoryToDispositionRelationCommonController implements OnInit, OnDestroy {
    factoryToDispositionRelationQueryService: FactoryToDispositionRelationQueryService;
    dataService: DataService;
    domain: FactoryToDispositionRelationDomain;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;

    constructor(factoryToDispositionRelationQueryService: FactoryToDispositionRelationQueryService, dataService: DataService, uiRouter: UIRouter, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, factoryToDispositionRelationService: FactoryToDispositionRelationService, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService) {
        super('factoryToDispositionRelationQuery', factoryToDispositionRelationService, dataService, uiRouter, factoryToDispositionRelationDomain, tipSharedService, messageDialogBoxService);
        this.dataService = dataService;
        this.domain = factoryToDispositionRelationDomain;
        this.factoryToDispositionRelationQueryService = factoryToDispositionRelationQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.languageObject;
        this.userData = this.dataService.getUser().getUserData();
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
                $log.info('FactoryList: ', data);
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
}