'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ExportLicenseListService } from './exportLicenseList.service';
import {ExportLicenseDomain, ExportLicenseDomainEventTypes} from '../exportLicense.domain';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { AcExportLicense } from 'src/sm_client/app/common/dataservice/domain/acExportLicense.model';
import { ExportLicenseCommonController } from '../exportLicenseCommon.controller';
@Component({
	selector: 'export-license-list',
	templateUrl: './exportLicenseList.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceListComponent
    ]
})
export class ExportLicenseList extends ExportLicenseCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ExportLicenseDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<AcExportLicense> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(private exportLicenseListService: ExportLicenseListService, exportLicenseDomain: ExportLicenseDomain, tipSharedService: TipSharedService, router: Router) {
        super("exportLicenseList", exportLicenseDomain, tipSharedService, exportLicenseListService, router);

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_LICENSE_LIST_GENERIC_NAME;

        this.domain = exportLicenseDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<AcExportLicense, ExportLicenseDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.exportLicenseListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
