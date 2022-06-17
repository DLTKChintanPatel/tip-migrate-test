import {Component, EventEmitter, Inject, Input, OnInit, Output, ViewChild} from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {FindFormLoginIdRequestDTO} from "../../../../common/dataservice/dto/findFormLoginIdRequestDTO.model";
import BaseComponentController from "../../../baseComponent.controller";
import {UIRouter} from "@uirouter/angular";
import {getGridInstance} from "../../../grid/grid.controller";

@Component({
  selector: 'tip-login-id-find-form',
  templateUrl: './loginIdFindForm.html'
})

export class LoginIdFindFormComponent extends BaseComponentController implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    additionalParams: any;
    supervisorFixed: boolean;
    forceCloseOperationWhenNoData: boolean;
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService,
                uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
	    super("loginIdFindForm", dataService, uiRouter, null, rootScope );
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    'loginIdFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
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
                //"cellTemplate": "loginIdViewTemplate"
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
                // "cellTemplate": (container, options) => {
                //     if (options.data.partBuyer) {
                //         container.append(`${options.data.partBuyer} `);
                //         container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownBuyer(${options.rowIndex})"></i>`)(this.$scope));
                //     }
                // }
            },
            {
                "alignment":    'center',
                "dataField":    'partPlanner',
                "caption":      this.lang.PLANNER,
                // "cellTemplate": (container, options) => {
                //     if (options.data.partPlanner) {
                //         container.append(`${options.data.partPlanner} `);
                //         container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownPlanner(${options.rowIndex})"></i>`)(this.$scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   this.lang.DEPARTMENT_NUMBER
            },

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
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(params?: any, multiSelect?: boolean) {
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

    drilldownLoginId(index) {

    }

    drilldownBuyer(index) {

    }

    drilldownPlanner(index) {

    }
    drilldownSupervisor() {
        this.messageDialogBoxService.show("DrillDown Component is not Migrated yet", new Enums().MESSAGE_DIALOG_BOX.OK);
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