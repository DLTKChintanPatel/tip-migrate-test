'use strict';

import { Component, OnDestroy, OnInit, Inject, viewChild, AfterViewInit, ChangeDetectionStrategy, signal, ChangeDetectorRef } from '@angular/core';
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
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { Router } from '@angular/router';
@Component({
	selector: 'inventory-status-list',
	templateUrl: './inventoryStatusList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceListComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class InventoryStatusList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    inventoryStatusListService: InventoryStatusListService;
    domain: InventoryStatusDomain;
    angularDataService: AngularDataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    gridInfoSignal = signal<CodeMaintenanceGridInfo<TempEmptyModel>>({});
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);

    constructor(inventoryStatusListService: InventoryStatusListService, angularDataService: AngularDataService,
        inventoryStatusDomain: InventoryStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router,
        private cdr: ChangeDetectorRef) {
        super("inventoryStatusList", angularDataService, navigationService, inventoryStatusDomain, tipSharedService, router);

        this.inventoryStatusListService = inventoryStatusListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = inventoryStatusDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.gridInfoSignal.update(info => ({
            ...info,
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_STATUS_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_STATUS_GRID_GENERIC_NAME
        }));
        this.subscribeToEventQueueService(this.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.prepareGridInfo();
        });
    }
    
    ngAfterViewInit() {
        this.queryData().then(()=> {
            this.prepareGridInfo();
        });
    }

    prepareGridInfo(): void {
        const listComp = this.codeMaintenanceListComponent();
        if (listComp) {
            this.gridInfoSignal.set(GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, InventoryStatusDomainEventTypes>(this.gridInfoSignal(), this.angularDataService, this.domain,
                listComp.changeSelectedRow.bind(listComp),
                this.inventoryStatusListService.getListGridColumns(this.vari[0]),
                listComp.navToTab.bind(listComp)));
            this.cdr.markForCheck();
        }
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
                    this.cdr.markForCheck();
                    resolve();
                } );
            });
    }
}

