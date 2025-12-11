'use strict';

import { Component, OnDestroy, OnInit, Inject, viewChild, AfterViewInit, ChangeDetectionStrategy, signal, ChangeDetectorRef } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AllocationStatusListService } from './allocationStatusList.service';
import {AllocationStatusDomain, AllocationStatusDomainEventTypes} from '../allocationStatus.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog'
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { TCMAllocationStatus } from 'src/sm_client/app/common/dataservice/domain/tcmAllocationStatus.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'allocation-status-list',
	templateUrl: './allocationStatusList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceListComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class AllocationStatusList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    allocationStatusListService: AllocationStatusListService;
    domain: AllocationStatusDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfoSignal = signal<CodeMaintenanceGridInfo<TCMAllocationStatus>>({});
    messageDialogBoxService: MessageDialogBoxService;
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);
   
    constructor(allocationStatusListService: AllocationStatusListService, angularDataService: AngularDataService,
        allocationStatusDomain: AllocationStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router,
        private cdr: ChangeDetectorRef) {
        super("allocationStatusList", angularDataService, navigationService, allocationStatusDomain, tipSharedService, router);

        this.allocationStatusListService = allocationStatusListService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.domain = allocationStatusDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.gridInfoSignal.update(info => ({
            ...info,
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.ALLOCATION_STATUS_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.ALLOCATION_STATUS_GRID_GENERIC_NAME
        }));
        this.subscribeToEventQueueService(this.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.prepareGridInfo();
        });
    }
    
    ngAfterViewInit() {
        this.queryData().then(()=>{
            this.prepareGridInfo();
        });
    }

    prepareGridInfo(): void {
        const listComp = this.codeMaintenanceListComponent();
        if (listComp) {
            this.gridInfoSignal.set(GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TCMAllocationStatus, AllocationStatusDomainEventTypes>(this.gridInfoSignal(), this.angularDataService, this.domain,
                listComp.changeSelectedRow.bind(listComp),
                this.allocationStatusListService.getListGridColumns(this.vari[0]),
                listComp.navToTab.bind(listComp)));
            this.cdr.markForCheck();
        }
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
                    this.cdr.markForCheck();
                    resolve();
                } );
            });
    }
}
