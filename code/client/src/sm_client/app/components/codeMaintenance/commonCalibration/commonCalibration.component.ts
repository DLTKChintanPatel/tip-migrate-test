'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CommonCalibrationService } from './commonCalibration.svc';
import { CommonCalibrationDomain } from './commonCalibration.domain';
import { CommonCalibrationCommonController } from './commonCalibrationCommon.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtCommCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
    selector: 'common-calibration',
    templateUrl: './commonCalibration.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
})
export class CommonCalibrationComponent extends CommonCalibrationCommonController  implements OnInit, OnDestroy {
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    
    constructor(commonCalibrationService: CommonCalibrationService, domain: CommonCalibrationDomain, tipSharedService: TipSharedService) {
        super('commonCalibration', domain, commonCalibrationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.loadDescriptionListsData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadDescriptionListsData(): void {
        this.domain.skillLevelList = [];
        this.domain.classCodeList = [];
        let params: DefaultListsForCriteriaRequestDTO = {
            "appliesToModule": "GT"
        };
        this.commonCalibrationService.getDescriptionListsData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.classCodeList = data.classCodeList;
                this.domain.skillLevelList = data.skillLevelList;
            }
        });
    }

    deleteSelectedRecord() {
        let params: GtCommCritRequestDTO = {
            "critCode":     this.domain.currentSelectedRecord.critCode,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.commonCalibrationService.deleteCommonCalibration(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
            }
        });
    }
}// Missing CommonModule export
