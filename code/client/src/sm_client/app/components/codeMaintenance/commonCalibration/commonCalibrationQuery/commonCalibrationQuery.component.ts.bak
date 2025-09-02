'use strict';
import { CommonCalibrationCommonController } from 'src/sm_client/app/components/codeMaintenance/commonCalibration/commonCalibrationCommon.controller';
import { CommonCalibrationQueryService } from './commonCalibrationQuery.svc';
import { CommonCalibrationService } from 'src/sm_client/app/components/codeMaintenance/commonCalibration/commonCalibration.svc';
import { CommonCalibrationDomain } from 'src/sm_client/app/components/codeMaintenance/commonCalibration/commonCalibration.domain';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GtCommCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model';
import { InspectionSkillLevelFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.component';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'common-calibration-queryData',
    templateUrl: './commonCalibrationQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class CommonCalibrationQueryComponent extends CommonCalibrationCommonController implements OnInit, OnDestroy {
    inspSkillLevelFindForm = new LazyLoadedChildHelper<InspectionSkillLevelFindFormComponent>();
    @ViewChild(InspectionSkillLevelFindFormComponent) set inspSkillLevelFindFormInit(element: InspectionSkillLevelFindFormComponent) {
        this.inspSkillLevelFindForm.componentSetter(element);
    }

    constructor(public commonCalibrationQueryService: CommonCalibrationQueryService, commonCalibrationService: CommonCalibrationService, domain: CommonCalibrationDomain, tipSharedService: TipSharedService, private router: Router) {
        super("commonCalibrationQuery", domain, commonCalibrationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryOk(): void {
        this.queryActiveRecords().then(data => {
             if(!isObjectNullOrEmpty(data)) {
                this.domain.clear();
                this.domain.originalGridData = data.gtCommCritList ?? [];
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = {};
                this.router.navigate([this.navigationService.getRouteForState('app.commoncalibration.commoncalibrationlist')]));
            }
        });
    }

    openInspSkillLevelFindForm(): void {
        this.inspSkillLevelFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    inspSkillLevelFindFormGridClickOK(selectedRows: GInspSkillLevel[]): void {
        this.domain.userData.skillLevel = selectedRows[0].skillLevel;
    }

    checkBoxToggled(event: Event): void {
        triStateCheckBoxToggled(event);
    }
}
