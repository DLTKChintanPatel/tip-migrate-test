// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit, EventEmitter, Output } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AcWorkDayListService } from './acWorkDayList.service';
import {AcWorkDayDomain, AcWorkDayDomainEventTypes} from '../acWorkDay.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { DateRangeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dateRangeRequestDTO.model';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'ac-work-day-list',
	templateUrl: './acWorkDayList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule,
        TipDateFieldModule
    ],
    
  })
export class AcWorkDayList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    acWorkDayListService: AcWorkDayListService;
    domain: AcWorkDayDomain;
    angularDataService: AngularDataService;
    vari: any[];
    dateStart: string;
    dateEnd: string;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(acWorkDayListService: AcWorkDayListService, angularDataService: AngularDataService,
        acWorkDayDomain: AcWorkDayDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("acWorkDayList", angularDataService, navigationService, acWorkDayDomain, tipSharedService);

        this.acWorkDayListService = acWorkDayListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AC_WORK_DAY_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AC_WORK_DAY_GRID_GENERIC_NAME;

        this.domain = acWorkDayDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();

    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, AcWorkDayDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.acWorkDayListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    runQuery() {
        let params : DateRangeRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        if (this.dateStart) {
            params.rangeStart = dateToFrmtDate(this.dateStart);
        }
        if (this.dateEnd) {
            params.rangeEnd = dateToFrmtDate(this.dateEnd);
        }
        this.acWorkDayListService.getAcWorkDays(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("getWorkDays: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.records;
                // let dataGrid = getGridInstance(this.acwdGridContainer);
                // dataGrid.refresh();
                this.domain.currentRecordIndex = 0;
                if (data.records && data.records.length > 0) {
                    this.domain.currentSelectedRecord = data.records[0];
                } else {
                    this.domain.currentSelectedRecord = {};
                }
                // this.changeSelectedRow(this);
                // this.gridScrollToRow(dataGrid, this.domain.currentRecordIndex);
            }
        });
    }
}
