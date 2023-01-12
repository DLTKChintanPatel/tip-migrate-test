'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { ExportLicenseListService } from './exportLicenseList.service';
import {ExportLicenseDomain, ExportLicenseDomainEventTypes} from '../exportLicense.domain';
import {UIRouter} from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { AcExportLicense } from 'src/sm_client/app/common/dataservice/domain/AcExportLicense.model';
import { ExportLicenseCommonController } from '../exportLicenseCommon.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';

@Component({
	selector: 'export-license-list',
	templateUrl: './exportLicenseList.html'
  })
export class ExportLicenseList extends ExportLicenseCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ExportLicenseDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<AcExportLicense> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(private exportLicenseListService: ExportLicenseListService, dataService: DataService,
        exportLicenseDomain: ExportLicenseDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("exportLicenseList", dataService, uiRouter, exportLicenseDomain, tipSharedService, messageDialogBoxService, exportLicenseListService);

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_LIST_GENERIC_NAME;

        this.domain = exportLicenseDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<AcExportLicense, ExportLicenseDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.exportLicenseListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
