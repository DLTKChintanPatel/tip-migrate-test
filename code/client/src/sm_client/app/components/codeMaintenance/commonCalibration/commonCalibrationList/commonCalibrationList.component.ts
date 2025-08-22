'use strict';
import { OnInit, OnDestroy, ViewChild, Component, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CommonCalibrationCommonController } from '../commonCalibrationCommon.controller';
import { CommonCalibrationDomain, CommonCalibrationDomainEventTypes } from '../commonCalibration.domain';
import { CommonCalibrationService } from '../commonCalibration.svc';
import { CommonCalibrationListService } from './commonCalibrationList.svc';
import { GridComponent } from '../../tipBasicComponents/tipBasicComponents/grid/grid.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { CodeMaintenanceGridInfo } from '../../codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GtCommCrit } from 'src/sm_client/app/common/dataservice/domain/gtCommCrit.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
    selector: 'common-calibration-list',
    templateUrl: './commonCalibrationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
})
export class CommonCalibrationListComponent extends CommonCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridInfo: CodeMaintenanceGridInfo<GtCommCrit> = {};
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    
    constructor(public commonCalibrationListService: CommonCalibrationListService, domain: CommonCalibrationDomain, 
        commonCalibrationService: CommonCalibrationService, tipSharedService: TipSharedService) {
        super("commonCalibrationList", domain, commonCalibrationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_LIST_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtCommCrit, CommonCalibrationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.commonCalibrationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }
}
