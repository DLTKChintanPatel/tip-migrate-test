// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AllocationStatusListService } from './allocationStatusList.service';
import {AllocationStatusDomain, AllocationStatusDomainEventTypes} from '../allocationStatus.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog'
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { TCMAllocationStatus } from 'src/sm_client/app/common/dataservice/domain/tcmAllocationStatus.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'allocation-status-list',
	templateUrl: './allocationStatusList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class AllocationStatusList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    allocationStatusListService: AllocationStatusListService;
    domain: AllocationStatusDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TCMAllocationStatus> = {};
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
   
    constructor(allocationStatusListService: AllocationStatusListService, angularDataService: AngularDataService,
        allocationStatusDomain: AllocationStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("allocationStatusList", angularDataService, navigationService, allocationStatusDomain, tipSharedService);

        this.allocationStatusListService = allocationStatusListService;
        this.messageDialogBoxService = messageDialogBoxService;
        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ALLOCATION_STATUS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ALLOCATION_STATUS_GRID_GENERIC_NAME;

        this.domain = allocationStatusDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.queryData().then(() => {
            this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TCMAllocationStatus, AllocationStatusDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
                this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
                this.allocationStatusListService.getListGridColumns(this.vari[0]), 
                this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        return new Promise<void>((resolve, reject) => {
            // TODO: Fix hlog usage - $log.info( 'queryData' );

            let params = {
                'rStatus':      "A",
                'businessUnit': this.userData.businessUnit
            };
            this.allocationStatusListService.getAllocationStatusList(params)
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'actionList: ', data );
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let modifiedData;
                        if (data.allocationStatusList != null) {
                            modifiedData = data.allocationStatusList.map(row => {
                                //row.dateModifiedValue = this.dateToFrmtDateDetailed(row.dateModified);
                                row.preventMaterialUsage = (row.preventMaterialUsage == 'T') ? true : false;
                                row.defaultForNewAlloc = (row.defaultForNewAllocation == 'T') ? true : false;
                                row.suppressHostDeAllocation = (row.suppressHostDeAllocation == 'T') ? true : false;
                                row.revisedAt = dateToFrmtDateDetailed(row.authoredAt);
                                row.revisedBy = row.author;
                                return row;
                            });
                        }
                        this.domain.originalGridData = modifiedData;
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                    }
                    resolve();
                } );
            });
    }
}
