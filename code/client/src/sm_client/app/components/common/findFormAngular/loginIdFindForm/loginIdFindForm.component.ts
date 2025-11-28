import {AfterViewInit, Component, EventEmitter, Inject, Input, Output, ViewChild} from '@angular/core';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from '../../../tipBasicComponents/grid/grid.types';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import {FindFormLoginIdRequestDTO} from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import BaseComponentController from "../../../baseComponent.controller";
import { TipInfoDrilldownComponent } from "../../tipInfoDrilldown/tipInfoDrilldown.component";
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';
import { firstValueFrom } from 'rxjs';
import CustomStore from 'devextreme/data/custom_store';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';

@Component({
  selector: 'tip-login-id-find-form',
  templateUrl: './loginIdFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormTextAttachmentComponent,
        TipInfoDrilldownComponent
    ]
})

export class LoginIdFindFormComponent extends BaseComponentController implements AfterViewInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<LoginIdFindFormEvent>();
    @Output() onCancelClicked = new EventEmitter();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<FindFormLoginIdDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown : TipInfoDrilldownComponent;
    loginIdFindFormCustomStore: CustomStore;

    additionalParams: any;
    supervisorFixed: boolean;
    forceCloseOperationWhenNoData: boolean;
    isExporting: boolean;
    findFormLoaded: boolean = true;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
	    super("loginIdFindForm", angularDataService, navigationService, null, tipSharedService, router);
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngAfterViewInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = 'loginIdFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       this.getGridConfig(gridContainer),
            "gridData":         this.loginIdFindFormCustomStore
        }
    }

    getGridConfig (gridContainer: string): TipGridConfig<FindFormLoginIdDTO>{
        const gridConfig = new FindFormGridUtils().getDefaultGridConfigWithPagination(this.findFormGridComponent.dataGrid,
            this.prepareGetGridConfigParams(gridContainer), this.getGridColumns(), this.multiSelect, this.clickOK.bind(this));

        return gridConfig;
    }

    prepareGetGridConfigParams(gridContainer: string): TipGridConfigPreparationParams {
		return {
			"isListGrid": false,
			"dataSource": this.loginIdFindFormCustomStore,
			"gridContainer": gridContainer,
		} as TipGridConfigPreparationParams;
	}

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      this.lang.LOGIN_ID,
                "cellTemplate": "loginIdViewTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   this.lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   this.lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'inspStamp',
                "caption":   this.lang.INSPECTION_STAMP
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   this.lang.PHONE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   this.lang.PHONE_EXTENSION
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   this.lang.EMAIL_ADDRESS
            },
            {
                "alignment":    'center',
                "dataField":    'partBuyer',
                "caption":      this.lang.BUYER,
                "cellTemplate": "partBuyerViewTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'partPlanner',
                "caption":      this.lang.PLANNER,
                "cellTemplate": "partPlannerViewTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   this.lang.DEPARTMENT_NUMBER
            }
    ];

        return columns;
    }

    queryFindFormData() {
        let params : FindFormLoginIdRequestDTO  = {
            "loginId":                this.findFormData.loginId,
            "departmentNumber":       this.findFormData.departmentNumber,
            "firstName":              this.findFormData.firstName,
            "lastName":               this.findFormData.lastName,
            "inspectionStamp":        this.findFormData.inspectionStamp,
            "countryCode":            this.findFormData.countryCode,
            "supervisor":             this.findFormData.supervisor,
            "securityGroup":          this.findFormData.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "includeMBURecord":       this.additionalParams?.includeMBURecord,
            "supplier":               (this.additionalParams?.supplier)? this.additionalParams.supplier: "",
            "siteCode":               (this.additionalParams?.siteCode)? this.additionalParams.siteCode: "",
            "includeInternalContact": this.additionalParams?.includeInternalContact,
            "supplierSiteCodeMap":    this.userData.supplierSiteCodeMap,
            "exportingData":		  this.isExporting
        };
        this.gridInfo.gridData = this.getCustomStoreForLoginIdQuery(params);
        this.findFormComponent.navigateToListTab();
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.hideFindForm();
    }

    clickCancel() {
        this.onCancelClicked.emit();
        this.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
        this.findFormLoaded = true;
    }

    showFindForm(params?: any, multiSelect?: boolean) {
        this.clearFields();
        setTimeout(() => {
            this.prepareGridInfo();
        });
        if (params) {
            this.additionalParams = params;
            if (params.includeInternalContact) {
                this.forceCloseOperationWhenNoData = true;
            }
            if (params.supervisor) {
                this.findFormData.supervisor = params.supervisor;
                this.supervisorFixed = true;
            } else {
                this.findFormData.supervisor = null;
                this.supervisorFixed = false;
            }
        } else {
            this.additionalParams = null;
        }
        if (this.findFormComponent && this.findFormGridComponent?.dataGrid) {
            this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
            this.multiSelect = multiSelect ? multiSelect : false;
        }
    }

    isOkDisable() {
        return (!this.findFormGridComponent?.getGridInstance() || this.findFormGridComponent?.getGridInstance().getSelectedRowKeys().length == 0);
    }

    drilldownLoginId(value) {
        this.infoDrilldown.viewInfoDrilldown(value, this.lang.LOGIN_ID, new Enums().INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownBuyer(value) {
        this.infoDrilldown.viewInfoDrilldown(value, this.lang.BUYER, new Enums().INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner(value) {
        this.infoDrilldown.viewInfoDrilldown(value, this.lang.PLANNER, new Enums().INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor() {
        this.infoDrilldown.viewInfoDrilldown(this.findFormData.supervisor, this.lang.SUPERVISOR, new Enums().INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    getCustomStoreForLoginIdQuery(params: FindFormLoginIdRequestDTO): CustomStore {
        const customStore = this.findFormGridComponent.dataGrid.setupCustomStoreForQuery("loginId", params, (params) => this.performLoginIdQuery(params));
        return customStore;
    }

    performLoginIdQuery(params: FindFormLoginIdRequestDTO) {
		return firstValueFrom(this.angularDataService.getLoginIdListWithPagination(params)).then((data) => {
			if (data.message) {
				let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
				this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
			}

			return Promise.resolve({
				"data":       data.loginIdList,
				"totalCount": data.totalCount
			});

		}).catch(err => {
			console.log(err);
			return Promise.resolve({
				"data":       [],
				"totalCount": 0
			});
		});
	}

    hideFindForm(): void {
        this.findFormComponent.hideFindForm();
        this.findFormLoaded = false;
    }
}

type FindFormDataType = {
    loginId?: string;
    firstName?: string;
    lastName?: string;
    inspectionStamp?: string;
    countryCode?: string;
    supervisor?: string;
    securityGroup?: string;
    departmentNumber?: string;
}

export type LoginIdFindFormEvent = FindFormLoginIdDTO[];
