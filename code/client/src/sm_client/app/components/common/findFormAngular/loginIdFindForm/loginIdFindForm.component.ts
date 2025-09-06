import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import {Component, EventEmitter, Inject, Input, OnInit, Output, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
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

export class LoginIdFindFormComponent extends BaseComponentController implements OnInit {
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

    additionalParams: any;
    supervisorFixed: boolean;
    forceCloseOperationWhenNoData: boolean;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
	    super("loginIdFindForm", angularDataService, navigationService, null, tipSharedService, router);
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'loginIdFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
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
        this.gridInfo.gridData = [];

        let params : FindFormLoginIdRequestDTO = {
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
            "supplierSiteCodeMap":    this.userData.supplierSiteCodeMap
        };

        this.angularDataService.getLoginIdFindFormList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.loginIdList;
                if (!(this.gridInfo?.gridData?.length > 0) && this.forceCloseOperationWhenNoData) {
                    this.findFormComponent.hideFindForm();
                    this.messageDialogBoxService.show(this.lang.NO_CONTACT_FOR_REASSIGN, new Enums().MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    clickCancel() {
        this.onCancelClicked.emit();
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(params?: any, multiSelect?: boolean) {
        this.clearFields();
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

        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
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

export type LoginIdFindFormEvent = FindFormLoginIdDTO[];// Missing CommonModule export
