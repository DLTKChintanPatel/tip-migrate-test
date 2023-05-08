
import { RiCommonCriteriaCommonController } from '../riCommonCriteriaCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiCommonCriteriaDomain } from '../riCommonCriteria.domain';
import { RiCommonCriteriaQueryService } from './riCommonCriteriaQuery.service';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { StateParams } from '@uirouter/core';
import { RiCommonCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { CommonCriteriaFindFormComponent, CommonCriteriaFindFormEvent } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from '../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { CriteriaClassCodeFindFormComponent } from '../../../common/findFormAngular/criteriaClassCodeFindForm/criteriaClassCodeFindForm.component';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { RiCommonCriteriaService } from '../riCommonCriteria.service';

@Component({
	selector: 'ri-common-criteria-query',
	templateUrl: './riCommonCriteriaQuery.html'
  })
export class RiCommonCriteriaQuery extends RiCommonCriteriaCommonController implements OnInit, OnDestroy {
	stateParams: StateParams;
	accountabilityArray: string[];
	activeDeactive: boolean;
	commonCriteriaFindFormComponent:  LazyLoadedChildHelper<CommonCriteriaFindFormComponent> = new LazyLoadedChildHelper();
	@ViewChild(CommonCriteriaFindFormComponent) set commonCriteriaFindFormComponentInit(element : CommonCriteriaFindFormComponent) {
        this.commonCriteriaFindFormComponent.componentSetter(element);
    }

	loginIdFindFormComponent:  LazyLoadedChildHelper<LoginIdFindFormComponent> = new LazyLoadedChildHelper();
	@ViewChild(LoginIdFindFormComponent) set loginIdFindFormComponentInit(element : LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }

	skillLevelFindFormComponent:  LazyLoadedChildHelper<SkillLevelFindFormComponent> = new LazyLoadedChildHelper();
	@ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormComponentInit(element : SkillLevelFindFormComponent) {
        this.skillLevelFindFormComponent.componentSetter(element);
    }

	criteriaClassCodeFindFormComponent:  LazyLoadedChildHelper<CriteriaClassCodeFindFormComponent> = new LazyLoadedChildHelper();
	@ViewChild(CriteriaClassCodeFindFormComponent) set criteriaClassCodeFindFormComponentInit(element : CriteriaClassCodeFindFormComponent) {
        this.criteriaClassCodeFindFormComponent.componentSetter(element);
    }
	
	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService, 
		public riCommonCriteriaQueryService: RiCommonCriteriaQueryService, public riCommonCriteriaService: RiCommonCriteriaService) {
		super("riCommonCriteriaQuery", domain, tipSharedService, riCommonCriteriaService);

    }

	ngOnInit(): void {
		super.onInit();
		this.stateParams = this.uiRouter.globals.params;
		this.domain.queryObject = this.domain.queryObject ? this.domain.queryObject : {};
        if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        this.userData = this.angularDataService.getUser().getUserData();
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];

		this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
			this.vari = this.angularDataService.returnLanguage();
		} );

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('ricommoncriteria')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.criteriaGridData);
        this.domain.includeChildBu = false;
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}

    initializeVariables(): void {
        this.activeDeactive = true;
        this.domain.includeChildBu = false;
        this.domain.queryObject.critCode = "";
        this.domain.queryObject.critDesc = "";
        this.domain.queryObject.classification = "";
        this.domain.queryObject.revisedDateFrom = undefined;
        this.domain.queryObject.revisedDateTo = undefined;
        this.domain.queryObject.revisedBy = "";
        this.domain.queryObject.skillLevel = "";
        this.domain.queryObject.accountabilityType = "";
        this.domain.queryObject.machineDataDeviceId = null;
        this.domain.saveDataDisable = true;
    }

    performQuery(): void {
        let params: RiCommonCritQueryRequestDTO = {
            "critCode":            this.domain.queryObject.critCode,
            "critDesc":            this.domain.queryObject.critDesc,
            "classification":      this.domain.queryObject.classification,
            "revisedBy":           this.domain.queryObject.revisedBy,
            "skillLevel":          this.domain.queryObject.skillLevel,
            "accountabilityType":  this.domain.queryObject.accountabilityType,
            "revisedDateFrom":     this.domain.queryObject.revisedDateFrom ? dateToFrmtDate(this.domain.queryObject.revisedDateFrom) : this.domain.queryObject.revisedDateFrom,
            "revisedDateTo":       this.domain.queryObject.revisedDateTo ?  dateToFrmtDate(this.domain.queryObject.revisedDateTo) : this.domain.queryObject.revisedDateTo,
            "includeChildBu":      this.domain.includeChildBu,
            "businessUnit":        this.userData.businessUnit,
            "machineDataDeviceId": this.domain.queryObject.machineDataDeviceId
        };
        this.riCommonCriteriaQueryService.getRiCommonCriteriaList(params).subscribe(data =>{
            if (data.message) {
                this.showOkWarningMessage(data.message);
            } else {
                this.domain.clear();
                this.domain.criteriaGridData = data.riCommCritList;
                this.domain.criteriaGridData = this.domain.criteriaGridData.map((data) => {
                    return this.fixDecimalPrecision(data);
                });
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.uiRouter.stateService.go( 'app.ricommoncriteria.ricommoncriterialist' );
            }
        });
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

