'use strict';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FactoryToDefectRelationQueryService } from './factoryToDefectRelationQuery.service';
import {FactoryToDefectRelationDomain} from '../factoryToDefectRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../../../../../components/common/enums-angular';
import { FactoryToDefectRelationCommonController } from '../factoryToDefectRelationCommon.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import * as lodash from 'lodash';
import { FactoryToDefectRelationService } from '../factoryToDefectRelation.service';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'factory-to-defect-relation-query',
	templateUrl: './factoryToDefectRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ],
    
  })
export class FactoryToDefectRelationQuery extends FactoryToDefectRelationCommonController implements OnInit, OnDestroy {
    factoryToDefectRelationQueryService: FactoryToDefectRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FactoryToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;

    constructor(factoryToDefectRelationQueryService: FactoryToDefectRelationQueryService, angularDataService: AngularDataService, 
        factoryToDefectRelationDomain: FactoryToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService, factoryToDefectRelationService: FactoryToDefectRelationService) {
        super("factoryToDefectRelationQuery", factoryToDefectRelationService, angularDataService, messageDialogBoxService, 
            navigationService, factoryToDefectRelationDomain, tipSharedService);
        this.factoryToDefectRelationQueryService = factoryToDefectRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = factoryToDefectRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryContract() {
        let params: FactoryListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "factoryCode":  this.domain.queryData.factoryCode,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.factoryToDefectRelationQueryService.getNcFactoryList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'factoryList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openFactoryFindForm() {
        this.factoryFindFormComponent.showFindForm();
    }

    findFormOkClicked(rows: FactoryFindFormEvent) {
        this.domain.queryData.factoryCode = rows[0].factoryCode;
    }
}
