
import { RiCommonCriteriaCommonController } from '../riCommonCriteriaCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiCommonCriteriaDomain } from '../riCommonCriteria.domain';
import { RiCommonCriteriaQueryService } from './riCommonCriteriaQuery.service';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, viewChild, effect } from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RiCommonCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { CriteriaClassCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/criteriaClassCodeFindForm/criteriaClassCodeFindForm.component';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { RiCommonCriteriaService } from '../riCommonCriteria.service';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'ri-common-criteria-query',
	templateUrl: './riCommonCriteriaQuery.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        CommonCriteriaFindFormComponent,
        LoginIdFindFormComponent,
        SkillLevelFindFormComponent,
        CriteriaClassCodeFindFormComponent
    ]
})
export class RiCommonCriteriaQuery extends RiCommonCriteriaCommonController implements OnInit, OnDestroy {
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	accountabilityArray: string[];

	// MIGRATION: Hybrid pattern - Keep LazyLoadedChildHelper + add viewChild() signals
	// LazyLoadedChildHelper for lazy loading functionality
	commonCriteriaFindFormComponent = new LazyLoadedChildHelper<CommonCriteriaFindFormComponent>();
	loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
	skillLevelFindFormComponent = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
	criteriaClassCodeFindFormComponent = new LazyLoadedChildHelper<CriteriaClassCodeFindFormComponent>();

	// viewChild() signals for component references (replaces @ViewChild decorators)
	commonCriteriaFindFormComponentRef = viewChild<CommonCriteriaFindFormComponent>(CommonCriteriaFindFormComponent);
	loginIdFindFormComponentRef = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);
	skillLevelFindFormComponentRef = viewChild<SkillLevelFindFormComponent>(SkillLevelFindFormComponent);
	criteriaClassCodeFindFormComponentRef = viewChild<CriteriaClassCodeFindFormComponent>(CriteriaClassCodeFindFormComponent);
	
	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService,
		public riCommonCriteriaQueryService: RiCommonCriteriaQueryService, public riCommonCriteriaService: RiCommonCriteriaService, protected router: Router) {
		super("riCommonCriteriaQuery", domain, tipSharedService, riCommonCriteriaService, router);

		// MIGRATION: Connect viewChild() signals to LazyLoadedChildHelper using effect()
		effect(() => {
			const component = this.commonCriteriaFindFormComponentRef();
			if (component) {
				this.commonCriteriaFindFormComponent.componentSetter(component);
			}
		});

		effect(() => {
			const component = this.loginIdFindFormComponentRef();
			if (component) {
				this.loginIdFindFormComponent.componentSetter(component);
			}
		});

		effect(() => {
			const component = this.skillLevelFindFormComponentRef();
			if (component) {
				this.skillLevelFindFormComponent.componentSetter(component);
			}
		});

		effect(() => {
			const component = this.criteriaClassCodeFindFormComponentRef();
			if (component) {
				this.criteriaClassCodeFindFormComponent.componentSetter(component);
			}
		});
    }

	ngOnInit(): void {
		super.onInit();
		this.stateParams = this.navigationService.getCurrentParams();
		this.domain.queryObject = this.domain.queryObject ? this.domain.queryObject : {};
        if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        this.userData = this.angularDataService.getUser().getUserData();
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('ricommoncriteria')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.criteriaGridData());
        this.domain.includeChildBu.set(false);
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}

    initializeVariables(): void {
        this.domain.includeChildBu.set(false);
        this.domain.queryObject.critCode = "";
        this.domain.queryObject.critDesc = "";
        this.domain.queryObject.classification = "";
        this.domain.queryObject.revisedDateFrom = undefined;
        this.domain.queryObject.revisedDateTo = undefined;
        this.domain.queryObject.revisedBy = "";
        this.domain.queryObject.skillLevel = "";
        this.domain.queryObject.accountabilityType = "";
        this.domain.queryObject.machineDataDeviceId = null;
        this.domain.saveDataDisable.set(true);
    }

    performQuery(): void {
        this.queryAndPopulateListGrid();
    }

    openCommonCriteriaFindForm(): void {
		this.commonCriteriaFindFormComponent.loadComponent().then(commonCriteriaFindForm => {
            commonCriteriaFindForm.showFindForm("RI", false);
        });
    }

    commonCriteriaFindFormGridClickOK(selectedRowData: CommonCriteriaFindFormEvent): void {
        if (selectedRowData && selectedRowData[0] && selectedRowData[0].critCode) {
            this.domain.queryObject.critCode = selectedRowData[0].critCode;
        }
    }

    openLoginIdFindFormModal(): void {
		this.loginIdFindFormComponent.loadComponent().then(loginIdFindForm => {
            loginIdFindForm.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowData: LoginIdFindFormEvent): void {
        if (selectedRowData && selectedRowData[0] && selectedRowData[0].loginId) {
            this.domain.queryObject.revisedBy = selectedRowData[0].loginId;
        }
    }

    openSkillLevelFindFormModal(): void {
		this.skillLevelFindFormComponent.loadComponent().then(skillLevelFindForm => {
            skillLevelFindForm.showFindForm();
        });
    }

    skillLevelFindFormGridClickOK(rowData: SkillLevelFindFormEvent): void {
        if (rowData && rowData[0].skillLevel) {
            this.domain.queryObject.skillLevel = rowData[0].skillLevel;
        }
    }

    openCriteriaClassCodeFindForm(): void {
		this.criteriaClassCodeFindFormComponent.loadComponent().then(criteriaClassCodeFindForm => {
            criteriaClassCodeFindForm.showFindForm();
        });
    }

    criteriaClassCodeFindFormGridClickOK(rowsData: GClassCode[]): void {
        if (rowsData && rowsData.length > 0 && rowsData[0] && rowsData[0].classification) {
            this.domain.queryObject.classification = rowsData[0].classification;
        }
    }
}

