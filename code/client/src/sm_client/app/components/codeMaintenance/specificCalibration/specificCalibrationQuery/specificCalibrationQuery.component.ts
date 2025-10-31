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
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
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
    GenericCodeMaintenanceQueryButtonRowComponent,
    CapitalizeDirective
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

    constructor(public specificCalibrationQueryService: SpecificCalibrationQueryService, public specificCalibrationService: SpecificCalibrationService, public domain: SpecificCalibrationDomain, public tipSharedService: TipSharedService, protected router: Router) {
        super('specificCalibrationQuery', specificCalibrationService, domain, tipSharedService, router);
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
                    this.domain.queryData.toolNum = response.selectedRows[0].toolNum;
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
        this.domain.queryActiveRecords = this.domain.queryData.active;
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
            "appliesToPmAnnual":     this.domain.queryData.appliesToPmAnnual,
            "active":                this.domain.queryData.active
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
                this.navigate(['/app/specificcalibration/specificcalibrationlist']);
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
            this.domain.queryData.skillLevel = rowData[0].skillLevel;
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
