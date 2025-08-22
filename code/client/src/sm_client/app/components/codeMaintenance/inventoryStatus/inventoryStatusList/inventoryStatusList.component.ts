// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InventoryStatusListService } from './inventoryStatusList.service';
import {InventoryStatusDomain, InventoryStatusDomainEventTypes} from '../inventoryStatus.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import $log from 'hlog'
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'inventory-status-list',
	templateUrl: './inventoryStatusList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class InventoryStatusList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    inventoryStatusListService: InventoryStatusListService;
    domain: InventoryStatusDomain;
    angularDataService: AngularDataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(inventoryStatusListService: InventoryStatusListService, angularDataService: AngularDataService,
        inventoryStatusDomain: InventoryStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("inventoryStatusList", angularDataService, navigationService, inventoryStatusDomain, tipSharedService);

        this.inventoryStatusListService = inventoryStatusListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_STATUS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_STATUS_GRID_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = inventoryStatusDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.queryData().then(() => {
                    // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
            this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, InventoryStatusDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
                this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
                this.inventoryStatusListService.getListGridColumns(this.vari[0]), 
                this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        return new Promise<void>((resolve) => {
            // TODO: Fix hlog usage - $log.info( 'queryData' );

            let params = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.inventoryStatusListService.getAllInventoryStatusData(params)
                .subscribe( response => {
                    // TODO: Fix hlog usage - $log.info( 'actionList: ', response );
                    if (response.message) {
                        let warningMessage = this.vari[0][response.message] ? this.vari[0][response.message] : response.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        for (let invStatus of response.tcmInventoryStatusList) {
                            let inventoryStatus: any;
                            inventoryStatus = invStatus;
                            inventoryStatus.revisedAt = dateToFrmtDateDetailed(inventoryStatus.authoredAt);
                            inventoryStatus.revisedBy = inventoryStatus.author;
                            inventoryStatus.desc = inventoryStatus.description;
                        }
                        this.domain.originalGridData = response.tcmInventoryStatusList;
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                    }
                    resolve();
                } );
            });
    }
}

