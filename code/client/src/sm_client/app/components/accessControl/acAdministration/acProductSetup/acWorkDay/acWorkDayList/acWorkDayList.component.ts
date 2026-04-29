'use strict';

import { ChangeDetectorRef, Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AcWorkDayListService } from './acWorkDayList.service';
import {AcWorkDayDomain, AcWorkDayDomainEventTypes} from '../acWorkDay.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { DateRangeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dateRangeRequestDTO.model';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
	selector: 'ac-work-day-list',
	templateUrl: './acWorkDayList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceListComponent,
        TipDateFieldModule
    ],
    
  })
export class AcWorkDayList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    acWorkDayListService: AcWorkDayListService;
    domain: AcWorkDayDomain;
    angularDataService: AngularDataService;
    dateStart: string;
    dateEnd: string;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(acWorkDayListService: AcWorkDayListService, angularDataService: AngularDataService,
        acWorkDayDomain: AcWorkDayDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router,
        private cdr: ChangeDetectorRef) {
        super("acWorkDayList", angularDataService, navigationService, acWorkDayDomain, tipSharedService, router);

        this.acWorkDayListService = acWorkDayListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AC_WORK_DAY_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AC_WORK_DAY_GRID_GENERIC_NAME;

        this.domain = acWorkDayDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    
    ngOnInit(): void {
        super.onInit();

    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, AcWorkDayDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.acWorkDayListService.getListGridColumns(this.lang()), 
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
                this.domain.currentRecordIndex = 0;
                if (data.records && data.records.length > 0) {
                    this.domain.currentSelectedRecord = data.records[0];
                } else {
                    this.domain.currentSelectedRecord = {};
                }
                // New gridInfo reference triggers GenericCodeMaintenanceListComponent's signal input,
                // causing it to re-evaluate domain.getOriginalGridData() and pass fresh results to the grid.
                // markForCheck() ensures the CD cycle reaches this component through the OnPush ancestors.
                this.gridInfo = { ...this.gridInfo };
                this.cdr.markForCheck();
            }
        });
    }
}
