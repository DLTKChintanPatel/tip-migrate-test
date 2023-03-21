// LINT_TAG EE7646194F424878835FA77D9C4F5FE7D2D5354ED66272C5576903E6006AE2EF
'use strict';
import $log from 'hlog';
import SpecificCalibrationController from '../specificCalibration.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openToolTypeFindForm } from '../../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { SpecificCalibrationCommonController } from '../specificCalibrationCommon.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SpecificCalibrationService } from '../specificCalibration.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SpecificCalibrationDomain } from '../specificCalibration.domain';
import { SpecificCalibrationQueryService } from './specificCalibrationQuery.service';
import lodash from 'lodash';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from '../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from '../../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
//import { classificationCodeFindForm } from '../../../common/classificationCodeFindForm/classificationCodeFindForm.controller';

@Component({
    selector: 'specific-calibration-query',
    templateUrl: './specificCalibrationQuery.html',
})

export class SpecificCalibrationQueryComponent extends SpecificCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit {
    skillLevelMRUValues: string[];
    defectLocationMRUValues: string[];
    specificCalibrationQueryWarningMessage: string;
    skillLevelFindFormComponent = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    toolTypeFindFormComponent = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();

    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
        this.skillLevelFindFormComponent.componentSetter(element);
    }

    @ViewChild(ToolTypeFindFormComponent) set toolTypeFindFormInit(element: ToolTypeFindFormComponent) {
        this.toolTypeFindFormComponent.componentSetter(element);
    }

    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }

    constructor(public specificCalibrationQueryService: SpecificCalibrationQueryService, public specificCalibrationService: SpecificCalibrationService,
        public domain: SpecificCalibrationDomain, public tipSharedService: TipSharedService) {
        super('specificCalibrationQuery', specificCalibrationService, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        if (!lodash.isEmpty(this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477) && !lodash.isEmpty(this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType)) {
            this.domain.accessType = this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType;
        }
        this.skillLevelMRUValues = this.dataService.getMRUList("skillLevelMRU");
        this.defectLocationMRUValues = this.dataService.getMRUList("defectLocationMRU");
        this.domain.deleteDisable = true;

        if (this.domain.accessType != "E") {
            this.domain.createNewDisable = true;
        } else {
            this.domain.createNewDisable = false;
        }
        this.domain.saveDataDisable = true;
        this.domain.allowCopyWizardInCurrentScreen = false;
        this.domain.allowCopyHeader = false;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.activate();
        this.updateButtons();
    }
    activate(): void {
        super.activate();
    }

    queryOk(): void {
        this.domain.toolNum = "";
        /* if (this.domain.query.skillLevel) {
            this.dataService.addMRUEntry("skillLevelMRU", this.domain.query.skillLevel);
        }
        if (this.domain.query.defectLocation) {
            this.dataService.addMRUEntry("defectLocationMRU", this.domain.query.defectLocation);
        }*/
        this.domain.queryData = this.domain.queryData ? this.domain.queryData : {};
        let params: GtCalCriteriaSpecificCalibrationRequestDTO = {
            "businessUnit":          this.userData.businessUnit,
            "toolNum":               this.domain.queryData.toolNum,
            "skillLevel":            this.domain.queryData.skillLevel,
            "classification":        this.domain.queryData.classification,
            "critCode":              this.domain.queryData.critCode,
            "critDesc":              this.domain.queryData.critDesc,
            "newArticle":            this.domain.queryData.newArticle,
            "calArticle":            this.domain.queryData.calArticle,
            "appliesToPmNewArticle": this.domain.queryData.appliesToPmNewArticle,
            "appliesToPmQuarterly":  this.domain.queryData.appliesToPmQuarterly,
            "appliesToPmUses":       this.domain.queryData.appliesToPmUses,
            "appliesToPmWeekly":     this.domain.queryData.appliesToPmWeekly,
            "appliesToPmSemiAnnual": this.domain.queryData.appliesToPmSemiAnnual,
            "appliesToPmMonthly":    this.domain.queryData.appliesToPmMonthly,
            "appliesToPmAnnual":     this.domain.queryData.appliesToPmAnnual
        };
        this.specificCalibrationService.getSpecificCalibrationList(params).subscribe(data => {
            if (!lodash.isEmpty(data.message)) {
                this.specificCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
                // angular.element('#specificCalibrationQueryWarningMess').modal('show');
                showModal('#specificCalibrationQueryWarningMess');
            } else {
                this.domain.clear();
                /*
                get the api key for calling the data ( gtSpecificCalibration )*/
                this.domain.criteriaGridData = data.gtCalCriteriaList;
                for (let row of this.domain.criteriaGridData) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                // this.$state.go('app.specificcalibration.specificcalibrationlist');
                this.uiRouter.stateService.go('app.specificcalibration.specificcalibrationlist');
            }
        });
    }

    queryClear(): void {
        this.domain.queryData = {
            "toolNum":               "",
            "skillLevel":            "",
            "classification":        "",
            "critCode":              "",
            "critDesc":              "",
            "newArticle":            undefined,
            "calArticle":            undefined,
            "appliesToPmNewArticle": undefined,
            "appliesToPmQuarterly":  undefined,
            "appliesToPmUses":       undefined,
            "appliesToPmWeekly":     undefined,
            "appliesToPmSemiAnnual": undefined,
            "appliesToPmMonthly":    undefined,
            "appliesToPmAnnual":     undefined
        };
    }

    /** openSkillLevelFindForm */
    openSkillLevelFindForm(): void {
        // angular.element('#skillLevelQuery').modal('show');
        showModal('#skillLevelQuery');
        // openSkillLevelFindForm(this);
        this.skillLevelFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }

    skillLevelFindFormGridClickOK(rowData: SkillLevelFindFormEvent): void {
        // angular.element('#skillLevelQuery').modal('hide');
        hideModal('#skillLevelQuery');
        if(!lodash.isEmpty(rowData) && !lodash.isEmpty(rowData[0])) {
            this.domain.queryData.skillLevel = rowData[0].skillLevel;
        }
        
    }

    // /** classificationCodeFindForm */
    // classificationCodeFindForm() {
    //     angular.element('#classificationCodeQuery').modal('show');
    //     classificationCodeFindForm(this);
    //  }

    //  classificationCodeGridClickOK()(rowData){
    //      angular.element('#classificationCodeQuery').modal('hide');
    //      //this.queryData.skillLevel = rowData[0].skillLevel;
    //  }
    openToolTypeFindForm(): void {
        // angular.element('#toolTypeFindFormQuery').modal('show');////
        showModal('#toolTypeFindFormQuery');
        // openToolTypeFindForm(this);
        this.toolTypeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }
    toolTypeFindFormGridClickOK(response: ToolTypeFindFormEvent): void {
        // angular.element('#toolTypeFindFormQuery').modal('hide');
        hideModal('#toolTypeFindFormQuery');
        if(!lodash.isEmpty(response) && !lodash.isEmpty(response[0])) {
            this.domain.toolNum = response[0].toolNum;
        }
    }
    
    clickWarningOk(): void {
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    openAssetFindFormQuery(): void {
        // angular.element("#assetNumberQuery").modal("show");
        showModal('#assetNumberQuery');
        let gtData: any = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        // openAssetNumberFindForm(this, false, gtData, null);
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, gtData, null);
        })
    }

    assetNumberFindFormGridClickOK(response: AssetNumberFindFormResponseType): void {
        // angular.element('#assetNumberQuery').modal('hide');
        hideModal('#assetNumberQuery');
        if (lodash.size(response.selectedRows) > 0) {
            this.domain.queryData.toolNum = response.selectedRows[0].toolNum;
        }
    }
}
