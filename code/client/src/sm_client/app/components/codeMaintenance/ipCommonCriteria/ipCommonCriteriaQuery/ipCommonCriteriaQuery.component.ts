import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GClassCode } from "src/sm_client/app/common/dataservice/domain/gClassCode.model";
import { GDefectLocation } from "src/sm_client/app/common/dataservice/domain/gDefectLocation.model";
import { GInspSkillLevel } from "src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model";
import { RiCommCrit } from "src/sm_client/app/common/dataservice/domain/riCommCrit.model";
import { FindFormLoginIdDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { CommonCriteriaFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
import { CriteriaClassCodeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/criteriaClassCodeFindForm/criteriaClassCodeFindForm.component";
import { DefectLocationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { SkillLevelFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { IpCommonCriteriaDomain } from "../ipCommonCriteria.domain";
import { IpCommonCriteriaService } from "../ipCommonCriteria.service";
import { IpCommonCriteriaController } from "../ipCommonCriteriaController";
import { IpCommonCriteriaQueryService } from "./ipCommonCriteriaQuery.service";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'ip-common-criteria-query',
    templateUrl: './ipCommonCriteriaQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        DefectLocationFindFormComponent,
        LoginIdFindFormComponent,
        SkillLevelFindFormComponent,
        CommonCriteriaFindFormComponent,
        CriteriaClassCodeFindFormComponent,
        CapitalizeDirective
    ]
})
export class IpCommonCriteriaQuery extends IpCommonCriteriaController implements OnInit, OnDestroy {

    skillLevelMRUValues: string[];
    defectLocationMRUValues: string[];
    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    ipCommonCriteriaQueryService: IpCommonCriteriaQueryService;
    critStatusArray: string[];
    accountabilityArray: string[];
    fieldToUpdate: string;

    defectLocationFindForm = new LazyLoadedChildHelper<DefectLocationFindFormComponent>();
    @ViewChild(DefectLocationFindFormComponent) set defectLocationFindFormInit(element: DefectLocationFindFormComponent) {
        this.defectLocationFindForm.componentSetter(element);
    }

    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(element);
    }

    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    @ViewChild(CommonCriteriaFindFormComponent) set commonCriteriaFindFormInit(element: CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    criteriaClassCodeFindForm = new LazyLoadedChildHelper<CriteriaClassCodeFindFormComponent>();
    @ViewChild(CriteriaClassCodeFindFormComponent) set criteriaClassCodeFindFormInit(element: CriteriaClassCodeFindFormComponent) {
        this.criteriaClassCodeFindForm.componentSetter(element);
    }

    constructor(ipCommonCriteriaQueryService: IpCommonCriteriaQueryService, angularDataService: AngularDataService, navigationService: NavigationService, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService, router: Router) {
        super("ipCommonCriteriaQuery", angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService, router); 

        this.ipCommonCriteriaDomain = ipCommonCriteriaDomain;
        this.ipCommonCriteriaQueryService = ipCommonCriteriaQueryService;
        this.skillLevelMRUValues = this.angularDataService.getMRUList( "skillLevelMRU" );
        this.defectLocationMRUValues = this.angularDataService.getMRUList( "defectLocationMRU" );
        this.updateButtons();
        this.ipCommonCriteriaDomain.saveDataDisable = true;
        this.critStatusArray = [ "", "N", "W", "A" ];
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryOk () {
        if ( this.ipCommonCriteriaDomain.query.skillLevel ) {
            this.angularDataService.addMRUEntry( "skillLevelMRU", this.ipCommonCriteriaDomain.query.skillLevel );
        }
        if ( this.ipCommonCriteriaDomain.query.defectLocation ) {
            this.angularDataService.addMRUEntry( "defectLocationMRU", this.ipCommonCriteriaDomain.query.defectLocation );
        }
        
        this.queryRecordsForListTab().then( data => {
            if (data != null) {
                this.ipCommonCriteriaDomain.clearList();
                this.ipCommonCriteriaDomain.criteriaGridData = lodash.cloneDeep(data.commonCriteriaList ?? []);
                for ( let row of this.ipCommonCriteriaDomain.criteriaGridData ) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.ipCommonCriteriaDomain.setCurrentGridResults( lodash.cloneDeep(this.ipCommonCriteriaDomain.criteriaGridData) );
                this.ipCommonCriteriaDomain.newQueryExecuted = true;
                this.ipCommonCriteriaDomain.modifiedCritRecord = {};
                this.navigate(['/app/ipcommoncriteria/ipcommoncriterialist'], {});
            }
        } );
    }

    queryClear () {
        this.ipCommonCriteriaDomain.query = {
            "critCode":              "",
            "skillLevel":            "",
            "defectLocation":        "",
            "referenceLocation":     "",
            "critDate":              null,
            "whoModified":           "",
            "critStatus":            "",
            "critDesc":              "",
            "classification":        "",
            "prvntIfPriorCritIncmp": undefined,
            "approved":              undefined,
            "completed":             undefined,
            "revisionRequired":      undefined,
            "dateApproved":          null,
            "approvedBy":            "",
            "dateCompleted":         null,
            "completedBy":           "",
            "accountabilityType":    ""
        };
        this.ipCommonCriteriaDomain.usingChildren = false;
    }

    //Find Form
    openDefectLocationFindForm() {
       this.defectLocationFindForm.loadComponent().then((element) => {
        element.showFindForm();
       });
    }

    defectLocationFindFormGridClickOK(selectedRow: GDefectLocation[]) {
        this.ipCommonCriteriaDomain.query.defectLocation = selectedRow[0].defectLocation;
    }

    openLoginIdForm(fieldToUpdate?: string) {
        this.fieldToUpdate = fieldToUpdate;
        this.loginIdFindForm.loadComponent().then((element) => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData?: FindFormLoginIdDTO[]) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.ipCommonCriteriaDomain.query[this.fieldToUpdate] = selectedRowsData[0].loginId;
        }
    }

    openSkillLevelFindFormModal () {
        
        this.skillLevelFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    skillLevelFindFormGridClickOK ( rowData: GInspSkillLevel[] ) {
        
        if (rowData && rowData.length > 0) {
            this.ipCommonCriteriaDomain.query.skillLevel = rowData[0].skillLevel;
        }
    }

    findFormCommonCrit () {
        this.commonCriteriaFindForm.loadComponent().then((element) => {
            element.showFindForm("IP");
        })
    }

    commonCriteriaFindFormGridClickOK ( rowData?: RiCommCrit[] ) {
        this.ipCommonCriteriaDomain.query.critCode = rowData[0].critCode;
    }

    openCriteriaClassCodeFindForm () {
        this.criteriaClassCodeFindForm.loadComponent().then((element) => {
            element.showFindForm();
        });
    }

    criteriaClassCodeFindFormGridClickOK (selectedRows?: GClassCode[]) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].classification) {
            this.ipCommonCriteriaDomain.query.classification = selectedRows[0].classification;
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}

