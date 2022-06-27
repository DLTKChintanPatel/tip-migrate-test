import $log from 'hlog';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipInfoDrilldownComponent } from '../../tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DocumentReassingmentComponent } from '../documentReassignment/documentReassignment.component';

@Component({
  selector: 'tip-person-approval-group-find-form',
  templateUrl: './personApprovalGroupFindForm.html'
})

export class PersonApprovalGroupFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() personOnlyFindForm: boolean;
    @Input() fromModuleScreen: any;
    @Input() viewApprovalGroupOnly: boolean;
    @Input() forceCloseOperationWhenNoData: boolean;
    @Input() parentScope: any;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    assigneeFindForm: PersonApprGrpFindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    searchBy: string;
    hideSearchOn: boolean;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    @ViewChild(DocumentReassingmentComponent) documentReassingmentComponent : DocumentReassingmentComponent

    loginIdMRUValues: string[];
    approvalGroupMRUValues: string[];
    commodityCodeMRUValues: string[];
    endUsePartNumMRUValues: string[];
    enums: Enums;
    isFromCC: boolean;
    isApproval: boolean;
    selectionModeMultiple: any;
    approvalOnly: any;
    supplierRestObj: any;
    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.assigneeFindForm = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.searchBy = 'person';
        this.hideSearchOn = false;
        this.loginIdMRUValues = this.dataService.getMRUList("loginIdMRU");
        this.approvalGroupMRUValues = this.dataService.getMRUList("approvalGroupMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.endUsePartNumMRUValues = this.dataService.getMRUList("endUsePartNumMRU");
        this.enums = new Enums();
	}

    ngOnInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    'personApprovalGroupFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.assigneeGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      this.lang.LOGIN_ID,
                "cellTemplate": "loginIdInfoTemplate",
                // "cellTemplate": (container, options) => {
                //     if (options.data.loginId) {
                //         container.append(`${options.data.loginId} `);
                //         container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownLoginId(${options.rowIndex})"></i>`)(this.$scope));
                //     }
                // }
            },
            {
                "alignment":    'center',
                "dataField":    'apprGrp',
                "caption":      this.lang.APPR_GRP,
                "cellTemplate": "approvalGroupInfoTemplate"
                // "cellTemplate": (container, options) => {
                //     if (options.data.apprGrp) {
                //         container.append(`${options.data.apprGrp} `);
                //         container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownApprovalGroup(${options.rowIndex})"></i>`)(this.$scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   this.lang.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   this.lang.LAST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   this.lang.EMAIL,
            },
            {
                "alignment": 'center',
                "dataField": 'groupName',
                "caption":   this.lang.GRP_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'forceLoginIdUse',
                "caption":   this.lang.FORCE_LOGINID_USE,
            },
            {
                "alignment": 'center',
                "dataField": 'telephone',
                "caption":   this.lang.TELEPHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'titleOccupation',
                "caption":   this.lang.TITLE_OCCUPATION,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentCode',
                "caption":   this.lang.DEPARTMENT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentName',
                "caption":   this.lang.DEPARTMENT_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentNumber',
                "caption":   this.lang.DEPARTMENT_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   this.lang.MODEL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'commodityCode',
                "caption":   this.lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   this.lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'ncEscalationEmailUser',
                "caption":   this.lang.NC_ESCALATION_EMAIL_USER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    queryToFindAssignee() {
        this.gridInfo.gridData = [];
        let apprGroup;
        if ( this.assigneeFindForm.loginId ) {
            this.dataService.addMRUEntry( "loginIdMRU", this.assigneeFindForm.loginId  );
        }
        if (this.assigneeFindForm.apprGrp ) {
            this.dataService.addMRUEntry( "approvalGroupMRU", this.assigneeFindForm.apprGrp  );
            apprGroup = this.assigneeFindForm.apprGrp.toUpperCase();
        }
        if ( this.assigneeFindForm.commodityCode ) {
            this.dataService.addMRUEntry( "commodityCodeMRU", this.assigneeFindForm.commodityCode  );
        }
        if ( this.assigneeFindForm.endUsePartNum ) {
            this.dataService.addMRUEntry( "endUsePartNumMRU", this.assigneeFindForm.endUsePartNum  );
        }
        let params = {
            "isSearchByPerson":                this.searchBy == 'person' ? true : false,
            "isSearchByApprGrp":               this.searchBy == 'apprGroup' ? true : false,
            "isSearchByCommCode":              this.searchBy == 'commCode' ? true : false,
            "isSearchByEndUsePartModelNumber": this.searchBy == 'endUsePartOrModelNum' ? true : false,
            "departmentNumber":                this.assigneeFindForm.departmentNumber,
            "loginId":                         this.assigneeFindForm.loginId,
            "apprGrp":                         apprGroup,
            "description":                     this.assigneeFindForm.description,
            "firstName":                       this.assigneeFindForm.firstName,
            "lastName":                        this.assigneeFindForm.lastName,
            "email":                           this.assigneeFindForm.email,
            "businessUnit":                    this.userData.businessUnit,
            "commodityCode":                   this.assigneeFindForm.commodityCode,
            "title":                           this.assigneeFindForm.title,
            "endUsePartNum":                   this.assigneeFindForm.endUsePartNum,
            "siteCode":                        this.assigneeFindForm.siteCode,
            "supplier":                        this.assigneeFindForm.supplier,
            "includeInternalContact":          this.assigneeFindForm.includeInternalContact,
            "supplierSiteCodeMap":             this.userData.supplierSiteCodeMap
        };
        this.angularDataService.findAssigneeList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.assigneeRecordList;
                if ((!this.gridInfo.gridData || this.gridInfo.gridData.length == 0) && this.forceCloseOperationWhenNoData) {
                    this.messageDialogBoxService.show(this.lang.NO_CONTACT_FOR_REASSIGN, new Enums().MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                if (this.fromModuleScreen == "LOGIN_ID" || this.searchBy === 'person' ) {
                    this.gridInfo.gridData = this.gridInfo.gridData.filter(function (row) {
                        return row.loginId ? true : false;
                    });
                } else if (this.viewApprovalGroupOnly || this.searchBy === 'apprGroup') {
                    this.gridInfo.gridData = this.gridInfo.gridData.filter(function (row) {
                        return row.apprGrp ? true : false;
                    });
                }
                this.findFormComponent.navigateToListTab();
            }
        });
        this.findFormComponent.navigateToListTab();
    }

    assigneeGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    findAssigneeModalClickCancel() {
        if ((this.fromModuleScreen == "AM_IDENTIFICATION") || (this.fromModuleScreen == "NC_APPROVALS") || (this.fromModuleScreen == "CH_APPROVALS") ||
            (this.fromModuleScreen == "CA_APPROVALS") || (this.fromModuleScreen == "NC_TYPE_APPR") || (this.fromModuleScreen == "APPROVAL_FIND_FORM") ||
            (this.fromModuleScreen == "DM_VOID_DOCUMENT") || (this.fromModuleScreen == "CH_APPROVALS") || (this.fromModuleScreen == "MASS_DOC_REASSIGNMENT") ||
            (this.fromModuleScreen == "FME_VOID_DOCUMENT") || (this.fromModuleScreen == "PLANNING_APPROVAL_TYPE") || (this.fromModuleScreen == "LOGIN_OR_APPROVAL_GROUP") ||
            (this.fromModuleScreen == "LOGIN_ID") || (this.fromModuleScreen == "DM_TYPE_APPR") || (this.fromModuleScreen == "DM_OWNER") || (this.fromModuleScreen == "NC_TYPE_FIELD") || (this.fromModuleScreen == "DM_CATEGORY_APPROVALS_NOTIFICATION") ||
            (this.fromModuleScreen == "NC_APPROVALS_NO_DEFAULT") || (this.fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") || (this.fromModuleScreen == "APQ_APPROVAL") ||
            (this.fromModuleScreen == "FME_APPROVALS_NO_DEFAULT") || (this.fromModuleScreen == "FME_APPROVAL") || (this.fromModuleScreen == "FME_APPROVALS") ||
            (this.fromModuleScreen == "RSK_APPROVALS_NO_DEFAULT") || (this.fromModuleScreen == "RSK_APPROVAL") || (this.fromModuleScreen == "RSK_APPROVALS") || (this.fromModuleScreen == "CM_APPROVAL")) {
           // angular.element('#reassignModel').modal('hide');
            if (this.fromModuleScreen == "CA_APPROVALS") {
                this.parentScope.createCAApprovalGroup(this.userData.loginId);
            } else if (this.fromModuleScreen == "NC_APPROVALS") {
                this.parentScope.createNCApprovalGroup(this.userData.loginId);
            } else if ((this.fromModuleScreen == "NC_APPROVALS_NO_DEFAULT" || this.fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") && this.parentScope.approvalGroupFindFormGridClickCancel) {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            } else if (this.fromModuleScreen == "APQ_APPROVAL") {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            } else if (this.fromModuleScreen == "CM_APPROVAL") {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            }
        } else if (this.fromModuleScreen.startsWith("QB-") || this.fromModuleScreen == "SINGLE_LOGIN_OR_APPROVAL_GROUP") {
            if (this.parentScope.approvalGroupFindFormGridClickCancel) {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            }
        } else {
            this.documentReassingmentComponent.showFindForm();
        }
        this.isFromCC = false;
    }

    clearFields() {
        this.assigneeFindForm = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;

        this.isApproval = true;
        switch (this.fromModuleScreen) {
            case "NC_APPROVALS":
            case "NC_APPROVALS_NO_DEFAULT":
                this.fromModuleScreen = "NC";
                break;
            case "CH_APPROVALS":
                this.fromModuleScreen = "CH";
                break;
            case "CA_APPROVALS":
            case "CA_APPROVALS_NO_DEFAULT":
                this.fromModuleScreen = "CA";
                break;
            default:
                this.fromModuleScreen = this.fromModuleScreen;
                break;
        }
        if (this.fromModuleScreen.startsWith("QB-")) {
            this.fromModuleScreen = this.fromModuleScreen.substring(3, this.fromModuleScreen.length);
        }
        this.searchBy = "person";
        this.forceCloseOperationWhenNoData = false;
        this.personOnlyFindForm =  this.userData.restrictSupplier ? true : false;
        this.hideSearchOn = false;
        this.viewApprovalGroupOnly = this.approvalOnly;
        if (this.supplierRestObj) {
            this.assigneeFindForm.supplier = this.supplierRestObj.supplier;
            this.assigneeFindForm.siteCode = this.supplierRestObj.siteCode;
            this.assigneeFindForm.includeInternalContact = this.supplierRestObj.includeInternalContact;
            this.forceCloseOperationWhenNoData = this.supplierRestObj.forceCloseOperationWhenNoData;
        }
        if (this.approvalOnly) {
            setTimeout(()=>{
                this.searchBy = "apprGroup";
                this.hideSearchOn = true;
            }, 0);
        }
        if (this.selectionModeMultiple) {
            if (this.selectionModeMultiple == true) {
                multiSelect = true;
            } else {
                multiSelect = false;
            }
        } else {
            multiSelect = false;
        }
        $log.info("openPersonApprovalGroupModal: ", this.fromModuleScreen, this.approvalOnly, multiSelect);
        this.findFormComponent.showFindForm();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrilldown.showInfoDrilldown(caption, params);
        }
    }
    showInfoSign(fieldData) {
        return !isNullOrEmpty(fieldData);
    }

    reassignCmntOkClick() {
        
    }
}


type PersonApprGrpFindFormDataType = {
    
    departmentNumber?: string,
    loginId?: string,
    description?: string,
    firstName?: string,
    lastName?: string,
    email?: string,
    businessUnit?: string,
    commodityCode?: string,
    title?: string,
    endUsePartNum?: string,
    siteCode?: string,
    supplier?: string,
    includeInternalContact?: boolean,
    apprGrp?: string
}