'use strict';
import { CommonCalibrationCommonController } from '../commonCalibrationCommon.controller';
import { CommonCalibrationQueryService } from './commonCalibrationQuery.svc';
import { CommonCalibrationService } from '../commonCalibration.svc';
import { CommonCalibrationDomain } from '../commonCalibration.domain';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { prepareCheckboxParams, triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GtCommCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model';
import { InspectionSkillLevelFindFormComponent } from '../../../common/findFormAngular/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.component';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';

@Component({
    selector: 'common-calibration-queryData',
    templateUrl: './commonCalibrationQuery.html'
})
export class CommonCalibrationQueryComponent extends CommonCalibrationCommonController implements OnInit, OnDestroy {
    inspSkillLevelFindForm = new LazyLoadedChildHelper<InspectionSkillLevelFindFormComponent>();
    @ViewChild(InspectionSkillLevelFindFormComponent) set inspSkillLevelFindFormInit(element: InspectionSkillLevelFindFormComponent) {
        this.inspSkillLevelFindForm.componentSetter(element);
    }

    constructor(public commonCalibrationQueryService: CommonCalibrationQueryService, commonCalibrationService: CommonCalibrationService, 
        domain: CommonCalibrationDomain, tipSharedService: TipSharedService) {
        super("commonCalibrationQuery", domain, commonCalibrationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryOk(): void {
        let params: GtCommCritRequestDTO = {
            "businessUnit":          this.userData.businessUnit,
            "critCode":              this.domain.queryData.critCode,
            "skillLevel":            this.domain.queryData.skillLevel,
            "critDesc":              this.domain.queryData.critDesc,
            "classification":        this.domain.queryData.classification,
            "newArticle":            prepareCheckboxParams(this.domain.queryData, "newArticle"),
            "calArticle":            prepareCheckboxParams(this.domain.queryData, "calArticle"),
            "appliesToPmNewArticle": prepareCheckboxParams(this.domain.queryData, "appliesToPmNewArticle"),
            "appliesToPmQuarterly":  prepareCheckboxParams(this.domain.queryData, "appliesToPmQuarterly"),
            "appliesToPmUses":       prepareCheckboxParams(this.domain.queryData, "appliesToPmUses"),
            "appliesToPmWeekly":     prepareCheckboxParams(this.domain.queryData, "appliesToPmWeekly"),
            "appliesToPmSemiAnnual": prepareCheckboxParams(this.domain.queryData, "appliesToPmSemiAnnual"),
            "appliesToPmIntervals":  prepareCheckboxParams(this.domain.queryData, "appliesToPmIntervals"),
            "appliesToPmMonthly":    prepareCheckboxParams(this.domain.queryData, "appliesToPmMonthly"),
            "appliesToPmAnnual":     prepareCheckboxParams(this.domain.queryData, "appliesToPmAnnual"),
        };
        this.commonCalibrationQueryService.getCommonCalibration(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.originalGridData = data.gtCommCritList;
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = {};
                this.uiRouter.stateService.go("app.commoncalibration.commoncalibrationlist");
            }
        });
    }

    openInspSkillLevelFindForm(): void {
        this.inspSkillLevelFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    inspSkillLevelFindFormGridClickOK(selectedRows: GInspSkillLevel[]): void {
        this.domain.queryData.skillLevel = selectedRows[0].skillLevel;
    }

    checkBoxToggled(event: Event): void {
        triStateCheckBoxToggled(event);
    }
}
