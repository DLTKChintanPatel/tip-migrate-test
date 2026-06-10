import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, viewChild, effect, signal } from "@angular/core";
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IpCommonCriteriaQuery extends IpCommonCriteriaController implements OnInit, OnDestroy {

    // Reactive MRU properties (used in template)
    readonly skillLevelMRUValues = signal<string[]>([]);
    readonly defectLocationMRUValues = signal<string[]>([]);

    // Reactive properties used in template
    readonly critStatusArray = signal<string[]>(["", "N", "W", "A"]);
    readonly accountabilityArray = signal<string[]>(["", "C", "P", "F", "A"]);

    // Non-reactive properties (internal state)
    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    ipCommonCriteriaQueryService: IpCommonCriteriaQueryService;
    fieldToUpdate: string;

    // ViewChild signals
    defectLocationFindFormElement = viewChild<DefectLocationFindFormComponent>(DefectLocationFindFormComponent);
    skillLevelFindFormElement = viewChild<SkillLevelFindFormComponent>(SkillLevelFindFormComponent);
    commonCriteriaFindFormElement = viewChild<CommonCriteriaFindFormComponent>(CommonCriteriaFindFormComponent);
    loginIdFindFormElement = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);
    criteriaClassCodeFindFormElement = viewChild<CriteriaClassCodeFindFormComponent>(CriteriaClassCodeFindFormComponent);

    // LazyLoadedChildHelpers
    defectLocationFindForm = new LazyLoadedChildHelper<DefectLocationFindFormComponent>();
    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    commonCriteriaFindForm = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    criteriaClassCodeFindForm = new LazyLoadedChildHelper<CriteriaClassCodeFindFormComponent>();

    constructor(ipCommonCriteriaQueryService: IpCommonCriteriaQueryService, angularDataService: AngularDataService, navigationService: NavigationService, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService, router: Router) {
        super("ipCommonCriteriaQuery", angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService, router);

        this.ipCommonCriteriaDomain = ipCommonCriteriaDomain;
        this.ipCommonCriteriaQueryService = ipCommonCriteriaQueryService;
        this.skillLevelMRUValues.set(this.angularDataService.getMRUList( "skillLevelMRU" ));
        this.defectLocationMRUValues.set(this.angularDataService.getMRUList( "defectLocationMRU" ));
        this.updateButtons();
        this.ipCommonCriteriaDomain.setSaveDataDisable(true);

        // Connect viewChild signals to LazyLoadedChildHelpers
        effect(() => {
            const element = this.defectLocationFindFormElement();
            if (element) this.defectLocationFindForm.componentSetter(element);
        });

        effect(() => {
            const element = this.skillLevelFindFormElement();
            if (element) this.skillLevelFindForm.componentSetter(element);
        });

        effect(() => {
            const element = this.commonCriteriaFindFormElement();
            if (element) this.commonCriteriaFindForm.componentSetter(element);
        });

        effect(() => {
            const element = this.loginIdFindFormElement();
            if (element) this.loginIdFindForm.componentSetter(element);
        });

        effect(() => {
            const element = this.criteriaClassCodeFindFormElement();
            if (element) this.criteriaClassCodeFindForm.componentSetter(element);
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryOk () {
        const query = this.ipCommonCriteriaDomain.getQuery();
        if ( query.skillLevel ) {
            this.angularDataService.addMRUEntry( "skillLevelMRU", query.skillLevel );
        }
        if ( query.defectLocation ) {
            this.angularDataService.addMRUEntry( "defectLocationMRU", query.defectLocation );
        }

        this.queryRecordsForListTab().then( data => {
            if (data != null) {
                this.ipCommonCriteriaDomain.clearList();
                const gridData = lodash.cloneDeep(data.commonCriteriaList ?? []);
                for ( let row of gridData ) {
                    (row as any).isInstTextRevised = 'F';
                    (row as any).isReviewTextRevised = 'F';
                }
                this.ipCommonCriteriaDomain.setCriteriaGridData(gridData);
                this.ipCommonCriteriaDomain.setCurrentGridResults( lodash.cloneDeep(gridData) );
                this.ipCommonCriteriaDomain.setNewQueryExecuted(true);
                this.ipCommonCriteriaDomain.setModifiedCritRecord({});
                this.navigate(['/app/ipcommoncriteria/ipcommoncriterialist'], {});
            }
        } );
    }

    queryClear () {
        this.ipCommonCriteriaDomain.setQuery({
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
        });
        this.ipCommonCriteriaDomain.setUsingChildren(false);
    }

    //Find Form
    openDefectLocationFindForm() {
       this.defectLocationFindForm.loadComponent().then((element) => {
        element.showFindForm();
       });
    }

    defectLocationFindFormGridClickOK(selectedRow: GDefectLocation[]) {
        this.ipCommonCriteriaDomain.updateQueryField('defectLocation', selectedRow[0].defectLocation);
    }

    openLoginIdForm(fieldToUpdate?: string) {
        this.fieldToUpdate = fieldToUpdate;
        this.loginIdFindForm.loadComponent().then((element) => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData?: FindFormLoginIdDTO[]) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.ipCommonCriteriaDomain.updateQueryField(this.fieldToUpdate as any, selectedRowsData[0].loginId);
        }
    }

    openSkillLevelFindFormModal () {
        
        this.skillLevelFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    skillLevelFindFormGridClickOK ( rowData: GInspSkillLevel[] ) {

        if (rowData && rowData.length > 0) {
            this.ipCommonCriteriaDomain.updateQueryField('skillLevel', rowData[0].skillLevel);
        }
    }

    findFormCommonCrit () {
        this.commonCriteriaFindForm.loadComponent().then((element) => {
            element.showFindForm("IP");
        })
    }

    commonCriteriaFindFormGridClickOK ( rowData?: RiCommCrit[] ) {
        this.ipCommonCriteriaDomain.updateQueryField('critCode', rowData[0].critCode);
    }

    openCriteriaClassCodeFindForm () {
        this.criteriaClassCodeFindForm.loadComponent().then((element) => {
            element.showFindForm();
        });
    }

    criteriaClassCodeFindFormGridClickOK (selectedRows?: GClassCode[]) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].classification) {
            this.ipCommonCriteriaDomain.updateQueryField('classification', selectedRows[0].classification);
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}

