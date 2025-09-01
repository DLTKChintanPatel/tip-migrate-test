// LINT_TAG EE7646194F424878835FA77D9C4F5FE7D2D5354ED66272C5576903E6006AE2EF
'use strict';
import { SpecificCalibrationCommonController } from '../specificCalibrationCommon.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SpecificCalibrationService } from '../specificCalibration.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SpecificCalibrationDomain } from '../specificCalibration.domain';
import { SpecificCalibrationQueryService } from './specificCalibrationQuery.service';
import * as lodash from 'lodash';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
@Component({
    selector: 'specific-calibration-query',
    templateUrl: './specificCalibrationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    SkillLevelFindFormComponent,
    ToolTypeFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ]
})

export class SpecificCalibrationQueryComponent extends SpecificCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit {
    skillLevelMRUValues: string[];
    defectLocationMRUValues: string[];
    specificCalibrationQueryWarningMessage: string;
    skillLevelFindFormComponent = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    toolTypeFindFormComponent = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();

    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
        this.skillLevelFindFormComponent.componentSetter(element);
    }

    @ViewChild(ToolTypeFindFormComponent) set toolTypeFindFormInit(element: ToolTypeFindFormComponent) {
        this.toolTypeFindFormComponent.componentSetter(element);
    }

    constructor(public specificCalibrationQueryService: SpecificCalibrationQueryService, public specificCalibrationService: SpecificCalibrationService, public domain: SpecificCalibrationDomain, public tipSharedService: TipSharedService, private router: Router) {
        super('specificCalibrationQuery', specificCalibrationService, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        if (!lodash.isEmpty(this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477) && !lodash.isEmpty(this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType)) {
            this.domain.accessType = this.userData.gtData.gtAccessMap.GTfrmGtCalCrit477.accessType;
        }
        this.skillLevelMRUValues = this.angularDataService.getMRUList("skillLevelMRU");
        this.defectLocationMRUValues = this.angularDataService.getMRUList("defectLocationMRU");
        this.domain.deleteDisable = true;

        if (this.domain.accessType != "E") {
            this.domain.createNewDisable = true;
        } else {
            this.domain.createNewDisable = false;
        }
        this.domain.saveDataDisable = true;
        this.domain.allowCopyWizardInCurrentScreen = false;
        this.domain.allowCopyHeader = false;

        this.subscribeToEventQueueService(this.domain, 'ASSET_NUMBER_FIND_FORM_GRID_CLICK_OK', (event: any) => {
            if(this.domain.assetNumberFindFormOpenedFrom == "query") {
                let response: AssetNumberFindFormResponseType = event.payload.response;
                if (lodash.size(response.selectedRows) > 0) {
                    this.domain.userData.toolNum = response.selectedRows[0].toolNum;
                }
            }
        });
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
        this.domain.queryActiveRecords = this.domain.userData.active;
        this.domain.userData = this.domain.userData ? this.domain.userData : {};
        let params: GtCalCriteriaSpecificCalibrationRequestDTO = {
            "businessUnit":          this.userData.businessUnit,
            "toolNum":               this.domain.userData.toolNum,
            "skillLevel":            this.domain.userData.skillLevel,
            "classification":        this.domain.userData.classification,
            "critCode":              this.domain.userData.critCode,
            "critDesc":              this.domain.userData.critDesc,
            "newArticle":            this.domain.userData.newArticle,
            "calArticle":            this.domain.userData.calArticle,
            "appliesToPmNewArticle": this.domain.userData.appliesToPmNewArticle,
            "appliesToPmQuarterly":  this.domain.userData.appliesToPmQuarterly,
            "appliesToPmUses":       this.domain.userData.appliesToPmUses,
            "appliesToPmWeekly":     this.domain.userData.appliesToPmWeekly,
            "appliesToPmSemiAnnual": this.domain.userData.appliesToPmSemiAnnual,
            "appliesToPmMonthly":    this.domain.userData.appliesToPmMonthly,
            "appliesToPmAnnual":     this.domain.userData.appliesToPmAnnual,
            "active":                this.domain.userData.active
        };
        this.specificCalibrationService.getSpecificCalibrationList(params).subscribe(data => {
            if (!lodash.isEmpty(data.message)) {
                this.specificCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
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
                this.router.navigate([this.navigationService.getRouteForState('app.specificcalibration.specificcalibrationlist')]));
            }
        });
    }

    openSkillLevelFindForm(): void {
        this.skillLevelFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }

    skillLevelFindFormGridClickOK(rowData: SkillLevelFindFormEvent): void {
        hideModal('#skillLevelQuery');
        if(!lodash.isEmpty(rowData) && !lodash.isEmpty(rowData[0])) {
            this.domain.userData.skillLevel = rowData[0].skillLevel;
        }
        
    }

    openToolTypeFindForm(): void {
        showModal('#toolTypeFindFormQuery');
        this.toolTypeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }
    toolTypeFindFormGridClickOK(response: ToolTypeFindFormEvent): void {
        hideModal('#toolTypeFindFormQuery');
        if(!lodash.isEmpty(response) && !lodash.isEmpty(response[0])) {
            this.domain.toolNum = response[0].toolNum;
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    openAssetFindFormQuery(): void {
        this.domain.assetNumberFindFormOpenedFrom = "query";
        let gtData: any = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        this.domain.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, gtData, null);
        })
    }
}
