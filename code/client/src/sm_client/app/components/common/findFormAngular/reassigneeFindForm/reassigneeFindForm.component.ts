import $log from 'hlog';
import { ChangeDetectorRef, Component, EventEmitter, inject, Input, OnInit, Output, ViewChild, ElementRef, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { TipInfoDrilldownComponent } from '../../tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty, isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { ApprovalIdsComponent } from '../approvalIds/approvalIds.component';
import lodash from 'lodash';
import { CommodityFindFormComponent } from '../commodityFindForm/commodityFindForm.component';
import { ModelNumberFindFormComponent } from '../modelNumberFindForm/modelNumberFindForm.component';
import { GApprGroups } from 'src/sm_client/app/common/dataservice/domain/gApprGroups.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import {  showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { FindAssigneeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findAssigneeRequestDTO.model';
import { SupplierContactDTO } from 'src/sm_client/app/common/dataservice/dto/supplierContactDTO.model';
import { GModelNumber } from 'src/sm_client/app/common/dataservice/domain/gModelNumber.model';
import { UserData } from 'src/sm_client/app/common/user/user';

@Component({
  selector: 'tip-reassignee-find-form',
  templateUrl: './reassigneeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        TipInfoDrilldownComponent,
        ApprovalIdsComponent,
        CommodityFindFormComponent,
        ModelNumberFindFormComponent
    ]
})

export class ReassigneeFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() fromModuleScreen: string;
    @Input() forceCloseOperationWhenNoData: boolean;
    @Input() parentScope: any;
    @Input() supplierRestObj: SupplierRestrictOptions;
    @Input() approvalOnly: boolean;
    @Input() showCCLoginFld: boolean;
    @Input() parentType: any;
    @Input() includeInactive: boolean;
    @Output() onOkClicked= new EventEmitter<any>();
    @Output() onReassign= new EventEmitter<ReassignParams>();
    multiSelect: boolean = false;
    assigneeFindForm: PersonApprGrpFindFormDataType;
    angularDataService: AngularDataService;
    userData: UserData;
    messageDialogBoxService: MessageDialogBoxService;
    searchBy: string;
    hideSearchOn: boolean;
    gridInfo: FindFormGridInfo<AssigneeRecordDataDTO> = {};
    @ViewChild(FindFormComponent) PersonApprovalFindFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    @ViewChild(ApprovalIdsComponent) approvalIdsComponent : ApprovalIdsComponent;
    @ViewChild(CommodityFindFormComponent) commodityFindFormComponent : CommodityFindFormComponent;

    @ViewChild(ModelNumberFindFormComponent) modelNumberFindFormComponent : ModelNumberFindFormComponent;
    @ViewChild('reassignModel', { static: false }) reassignModel: ElementRef;
    loginIdMRUValues: string[];
    approvalGroupMRUValues: string[];
    commodityCodeMRUValues: string[];
    endUsePartNumMRUValues: string[];
    enums: Enums;
    isFromCC: boolean;
    isApproval: boolean;
    isNewAssigneeValid: boolean;
    errorShow: boolean;
    showReassignCommentRequired: boolean;
    newWhoResp: string;
    appGroup: GApprGroups;
    ccLoginId: string;
    reassignComntText: string;
    warningMessage: string;
    moduleName: string;
    funcModule: string;
    reassignParams: ReassignParams;
    errorShow2: boolean;
    includeInternalContact: boolean;
    disablePrimary: boolean;
    contactList: SupplierContactDTO[];
    disableSecondary: boolean;
    openedReassignModal: boolean = false;
    newWhoRespName: string;
    private cdr = inject(ChangeDetectorRef);

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.assigneeFindForm = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.searchBy = 'person';
        this.hideSearchOn = false;
        this.loginIdMRUValues = this.angularDataService.getMRUList("loginIdMRU");
        this.approvalGroupMRUValues = this.angularDataService.getMRUList("approvalGroupMRU");
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        this.endUsePartNumMRUValues = this.angularDataService.getMRUList("endUsePartNumMRU");
        this.enums = new Enums();
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.isNewAssigneeValid = false;
        this.errorShow = false;
        this.showReassignCommentRequired = false;
        this.funcModule = this.fromModuleScreen;
    }

    prepareGridInfo() {
		let gridContainer = 'reassigneeFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(),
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
                "caption":      this.lang()?.LOGIN_ID,
                "cellTemplate": "loginIdInfoTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'apprGrp',
                "caption":      this.lang()?.APPROVAL_GROUP,
                "cellTemplate": "approvalGroupInfoTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   this.lang()?.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   this.lang()?.LAST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   this.lang()?.EMAIL,
            },
            {
                "alignment": 'center',
                "dataField": 'groupName',
                "caption":   this.lang()?.GRP_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'forceLoginIdUse',
                "caption":   this.lang()?.FORCE_LOGINID_USE,
            },
            {
                "alignment": 'center',
                "dataField": 'telephone',
                "caption":   this.lang()?.TELEPHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'titleOccupation',
                "caption":   this.lang()?.TITLE_OCCUPATION,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentCode',
                "caption":   this.lang()?.DEPARTMENT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentName',
                "caption":   this.lang()?.DEPARTMENT_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentNumber',
                "caption":   this.lang()?.DEPARTMENT_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   this.lang()?.MODEL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'commodityCode',
                "caption":   this.lang()?.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'ncEscalationEmailUser',
                "caption":   this.lang()?.NC_ESCALATION_EMAIL_USER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    mruEntries() {
        let mruValues = new Map<string,string>();
        mruValues.set("loginIdMRU",this.assigneeFindForm.loginId);
        mruValues.set("approvalGroupMRU",this.assigneeFindForm.apprGrp);
        mruValues.set("commodityCodeMRU",this.assigneeFindForm.commodityCode);
        mruValues.set("endUsePartNumMRU",this.assigneeFindForm.endUsePartNum);
        let self = this;
        mruValues.forEach(function(value,key){
            if (value) {
                self.angularDataService.addMRUEntry(key,value);
            }
        });
    }

    queryToFindAssignee() {
        this.gridInfo.gridData = [];
        let apprGroup;
        this.assigneeFindForm.includeInternalContact = this.includeInternalContact;
        this.mruEntries();
        if (this.assigneeFindForm.apprGrp ) {
            apprGroup = this.assigneeFindForm.apprGrp.toUpperCase();
        }

        let params: FindAssigneeRequestDTO = {
            "isSearchByPerson":                this.searchBy == 'person',
            "isSearchByApprGrp":               this.searchBy == 'apprGroup',
            "isSearchByCommCode":              this.searchBy == 'commCode',
            "isSearchByEndUsePartModelNumber": this.searchBy == 'endUsePartOrModelNum',
            "searchBySupplier":                this.searchBy == 'supplier',
            "searchByCustomerContact":         this.searchBy == 'customerContact',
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
            "siteCode":                        this.restrictedUser() && this.searchBy != 'supplier' ? '' : this.assigneeFindForm.siteCode,
            "supplier":                        this.restrictedUser() && this.searchBy != 'supplier' ? '' : this.assigneeFindForm.supplier,
            "includeInternalContact":          this.assigneeFindForm.includeInternalContact,
            "includeInactive":                 this.includeInactive,
            "supplierSiteCodeMap":             this.userData.supplierSiteCodeMap
        };
        if (params.searchByCustomerContact) {
            if (this.assigneeFindForm.primaryOrSecondary == 'primary') {
                params.loginId = this.assigneeFindForm.primaryCustomerLoginId;
            } else if (this.assigneeFindForm.primaryOrSecondary == 'secondary') {
                params.loginId = this.assigneeFindForm.secondaryCustomerLoginId;
            }
        } else if (params.isSearchByApprGrp) {
            params.supplier = this.assigneeFindForm.approvalsSupplierNumber;
            params.siteCode = this.assigneeFindForm.approvalsSiteCode;
        } else if (params.isSearchByPerson) {
            params.supplier = '';
            params.siteCode = '';
            params.includeInternalContact = false;
        }
        this.angularDataService.findAssigneeList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.assigneeRecordList;
                if ((!this.gridInfo.gridData || this.gridInfo.gridData.length == 0) && this.forceCloseOperationWhenNoData) {
                    this.messageDialogBoxService.show(this.lang()?.NO_CONTACT_FOR_REASSIGN, new Enums().MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                if (this.fromModuleScreen == "LOGIN_ID" || this.searchBy === 'person' ) {
                    this.gridInfo.gridData = this.gridInfo.gridData.filter(function (row) {
                        return row.loginId ? true : false;
                    });
                /* Filters out MBU Planning Approval Types from results to be displayed in find form if query from CBU TWJ-7884 */
                } else if (this.fromModuleScreen == "PLANNING_APPROVAL_TYPE" && this.userData?.businessUnitObj?.buIsMasterBu == "F") {
                    let currentBusinessUnit = this.userData.businessUnit;
                    this.gridInfo.gridData = this.gridInfo.gridData.filter(bu => bu.businessUnit == currentBusinessUnit);
                    //this.assigneeListGridData = this.assigneeListGridData.filter(bu => bu.businessUnit == currentBusinessUnit);
                } else if (this.approvalOnly || this.searchBy === 'apprGroup') {
                    this.gridInfo.gridData = this.gridInfo.gridData.filter(function (row) {
                        return row.apprGrp ? true : false;
                    });
                }
                this.PersonApprovalFindFormComponent.navigateToListTab();
            }
        });
    }

    findAssigneeModalClickCancel() {
        let fromModuleScreens = ["AM_IDENTIFICATION", "AM_IDENTIFICATION_ASSIGN_TO", "NC_APPROVALS",
        "CH_APPROVALS",
        "CA_APPROVALS",
        "NC_TYPE_APPR",
        "APPROVAL_FIND_FORM",
        "DM_VOID_DOCUMENT",
        "CH_APPROVALS",
        "MASS_DOC_REASSIGNMENT",
        "FME_VOID_DOCUMENT",
        "PLANNING_APPROVAL_TYPE",
        "LOGIN_OR_APPROVAL_GROUP",
        "LOGIN_ID",
        "DM_TYPE_APPR",
        "DM_OWNER",
        "NC_TYPE_FIELD",
        "DM_CATEGORY_APPROVALS_NOTIFICATION",
        "NC_APPROVALS_NO_DEFAULT",
        "CA_APPROVALS_NO_DEFAULT",
        "APQ_APPROVAL",
        "FME_APPROVALS_NO_DEFAULT",
        "FME_APPROVAL",
        "FME_APPROVALS",
        "RSK_APPROVALS_NO_DEFAULT",
        "RSK_APPROVAL",
        "RSK_APPROVALS",
        "CM_APPROVAL",
        "DM_DEPT_TO_APPROVAL",
        "DM_ESC",
        "DM_APPROVALS"];
        if (fromModuleScreens.includes(this.fromModuleScreen)) {
            this.PersonApprovalFindFormComponent.hideFindForm();
            if (this.fromModuleScreen == "CA_APPROVALS") {
                this.parentScope.createCAApprovalGroup(this.userData.loginId);
            } else if (this.fromModuleScreen == "NC_APPROVALS") {
                this.parentScope.createNCApprovalGroup(this.userData.loginId);
            } else if ((this.fromModuleScreen == "NC_APPROVALS_NO_DEFAULT" || this.fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") && this.parentScope.approvalGroupFindFormGridClickCancel) {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            } else if (this.fromModuleScreen == "APQ_APPROVAL") {
                this.parentScope.approvalGroupFindFormGridClickCancel();
                this.PersonApprovalFindFormComponent.hideFindForm();
            } else if (this.fromModuleScreen == "CM_APPROVAL") {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            } else if(this.fromModuleScreen == "RSK_APPROVAL") {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            } else if(this.fromModuleScreen == "DM_APPROVALS") {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            }
        } else if (this.fromModuleScreen.startsWith("QB-") || this.fromModuleScreen == "SINGLE_LOGIN_OR_APPROVAL_GROUP") {
            if (this.parentScope.approvalGroupFindFormGridClickCancel) {
                this.parentScope.approvalGroupFindFormGridClickCancel();
            }
            this.PersonApprovalFindFormComponent.hideFindForm();
        } else {
            this.assigneeModelClickCancel();
        }
        this.isFromCC = false;
    }
    assigneeModelClickCancel() {
        this.PersonApprovalFindFormComponent.hideFindForm();
        if(this.openedReassignModal) {
            ($(this.reassignModel.nativeElement) as any).modal('show');
        }
    }

    validateReassignmentUser() {
        if (this.searchBy == 'person' && this.assigneeFindForm.loginId && this.assigneeFindForm.loginId.length > 0 && (this.fromModuleScreen == "APQ" || this.fromModuleScreen == "AM" || this.fromModuleScreen == "CA" || this.fromModuleScreen == "CM" ||
        this.fromModuleScreen == "DM" || this.fromModuleScreen == "FME" || this.fromModuleScreen == "NC" || this.fromModuleScreen == "RSK" || this.fromModuleScreen == "AM_IDENTIFICATION_ASSIGN_TO")) {
            let validationParams = {};
            switch (this.fromModuleScreen) {
                case "APQ":
                case "AM":
                case "AM_IDENTIFICATION_ASSIGN_TO":
                case "CA":
                case "CM":
                case "FME":
                case "NC":
                case "RSK":
                    validationParams = {
                        "businessUnit":               this.userData.businessUnit,
                        "loginId":                    this.assigneeFindForm.loginId,
                        "supplier":                   this.parentScope.reassignmentSupplier,
                        "siteCode":                   this.parentScope.reassignmentSiteCode,
                        "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode
                    };

                    this.angularDataService.validateDocumentReassignmentUser(validationParams).subscribe( data => {
                        if ( data?.message ) {
                            this.warningMessage = data.message;
                            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (!data?.valid) {
                            this.warningMessage = this.lang().INVALID_REASSIGNMENT;
                            this.messageDialogBoxService.show(this.warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.queryToFindAssignee();
                        }
                    });
                    break;
                case "DM":
                    validationParams = {
                        "businessUnit":               this.userData.businessUnit,
                        "loginId":                    this.assigneeFindForm.loginId,
                        "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                        "dmsn":                       this.parentScope.domain.dmData.dmRecord.dmsn
                    };

                    this.angularDataService.validateDmDocumentReassignmentUser(validationParams).subscribe( data => {
                        if ( data?.message ) {
                            this.warningMessage = data.message;
                            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (!data?.valid) {
                            this.warningMessage = this.lang().INVALID_REASSIGNMENT;
                            this.messageDialogBoxService.show(this.warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.queryToFindAssignee();
                        }
                    });
                    break;
            }
        } else {
            this.queryToFindAssignee();
        }
    }

    showPersonApprovalFindForm(multiSelect?: boolean, supplierRestObj?: SupplierRestrictOptions, isApproval?: boolean): void {
        this.PersonApprovalFindFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.isApproval = isApproval ? isApproval : false;
        this.supplierRestObj = supplierRestObj ?? this.supplierRestObj;
        switch (this.fromModuleScreen) {
            case "NC_APPROVALS":
            case "NC_APPROVALS_NO_DEFAULT":
                this.funcModule = "NC";
                break;
            case "CH_APPROVALS":
                this.funcModule = "CH";
                break;
            case "CA_APPROVALS":
            case "CA_APPROVALS_NO_DEFAULT":
                this.funcModule = "CA";
                break;
            case "CM_APPROVAL":
                this.funcModule = "CM";
                break;
            default:
                this.funcModule = this.fromModuleScreen;
                break;
        }
        if (this.fromModuleScreen.startsWith("QB-")) {
            this.funcModule = this.fromModuleScreen.substring(3, this.fromModuleScreen.length);
        }
        this.initializeValues();
        $log.info("openreassigneeModal: ", this.fromModuleScreen, this.approvalOnly, multiSelect);
        this.PersonApprovalFindFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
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

    ngAfterViewInit() {
        ($(this.reassignModel.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
        ($(this.reassignModel.nativeElement).find('.modal-dialog') as any).draggable({ "handle": '.modal-header' });
        $('#reassignModel').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
    }

    isSingleCase(value) {
        if (value == value.toUpperCase()) {
            return null;
        } else if (value == value.toLowerCase()) {
            return null;
        } else {
            return this.lang()?.INVALID_MIXED;
        }
    }
    validateAssignee() {
        return new Promise<string>((resolve)=>{
            if (!this.isFromCC) {
                let params = {
                    "loginId": this.newWhoResp,
                };
                //check for mixed case, which is instant fail without the need for a server call.
                let msg = this.isSingleCase(this.newWhoResp);
                if (msg) {
                    // parentScope.warningMessage = msg;
                    $("#newAssigneeId").css("border-color", "red");
                    this.isNewAssigneeValid = false;
                    this.errorShow = true;
                   // this.messageDialogBoxService.show(msg, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.angularDataService.validateAssignToData(params, true).subscribe(data => {
                        if (data.message) {
                            this.parentScope.warningMessage = data.message;
                            $("#newAssigneeId").css("border-color", "red");
                            this.isNewAssigneeValid = false;
                            this.errorShow = true;
                           // this.messageDialogBoxService.show(data.message, new Enums().MESSAGE_DIALOG_BOX.OK);
                        } else {
                            $("#newAssigneeId").css("border-color", "");
                            this.appGroup = data.appGroup;
                            this.isNewAssigneeValid = true;
                            this.errorShow = false;
                        }
                        resolve('');
                    });
                }
            } else {
                resolve('');
            }
        });
    }

    clearAllAssigneeInfo(isFromCC: boolean): void {
        this.appGroup = null;
        this.newWhoResp = isFromCC ? this.newWhoResp : null;
    }

    findAssignee(isFromCC) {
        this.clearAllAssigneeInfo(isFromCC);
        ($(this.reassignModel.nativeElement) as any).modal('hide');
        this.PersonApprovalFindFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.isFromCC = isFromCC;
        this.initializeValues();
    }
    validateCC() {
        let params = {
            "loginId": this.ccLoginId,
        };
        //check for mixed case, which is instant fail without the need for a server call.
        let msg = this.isSingleCase(this.ccLoginId);
        if (msg) {
            $("#ccLoginId").css("border-color", "red");
            this.isNewAssigneeValid = false;
            this.errorShow2 = true;
            //this.messageDialogBoxService.show(msg, new Enums().MESSAGE_DIALOG_BOX.OK);
        } else {
            return this.angularDataService.validateAssignToData(params, true).subscribe(data => {
                if (data.message) {
                    $("#ccLoginId").css("border-color", "red");
                    this.isNewAssigneeValid = false;
                    this.errorShow2 = true;
                   // this.messageDialogBoxService.show(data.message, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    $("#ccLoginId").css("border-color", "");
                    // this.appGroup = data.data.appGroup;
                    this.isNewAssigneeValid = this.newWhoResp ? true : false;
                    this.errorShow2 = false;
                }
            });
        }
    }
    commentTextChanged() {
        if ((this.fromModuleScreen == "NC" && this.parentScope.ncType.reasCmntPrmpt == 'T') || (this.fromModuleScreen == "CH" && this.parentScope.chTypeObject.reasCmntPrmpt == 'T') || (this.fromModuleScreen == "CA" && this.parentScope.caType.reasCmntPrmpt == 'T')) {
            if (this.userData.restrictSupplier) {
                if (this.reassignComntText) {
                    this.isNewAssigneeValid = true;
                } else {
                    this.isNewAssigneeValid = false;
                }
            } else {
                if (this.reassignComntText) {
                    if (this.newWhoResp) {
                        this.isNewAssigneeValid = true;
                    } else {
                        this.isNewAssigneeValid = false;
                    }
                } else {
                    this.isNewAssigneeValid = true;
                }
            }
        }
    }

    reassignCmntCancelClick() {
        this.reassignComntText = "";
        this.newWhoResp = "";
        this.isNewAssigneeValid = false;
        this.errorShow = false;
        this.ccLoginId = "";
        this.isFromCC = false;
        this.openedReassignModal = false;
        $("#newAssigneeId").css("border-color", "");
        ($(this.reassignModel.nativeElement) as any).modal('hide');
        if (this.fromModuleScreen == "MASS_CA_NC_COMM" || this.fromModuleScreen == "APQ" || this.fromModuleScreen == "FME" || this.fromModuleScreen == "CM") {
            this.parentScope.cancelReassignModal();
        } else if (this.parentScope.cancelReassignModal) {
            this.parentScope.cancelReassignModal();
        }
        ($(this.reassignModel.nativeElement) as any).modal('hide');
    }
    reassignCmntOkClick() {
        let modules: string[] = [ 'NC', 'CA', 'APQ', 'RSK', 'FME', 'CH', 'CM' ];
        if (modules.includes(this.fromModuleScreen) && this.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                if (this.parentType.reasCmntPrmpt == 'T') {
                    this.warningMessage = this.lang()?.PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING;
                    showModal("#warningMess");
                }
                return;
            }
        }
        if (!this.userData.restrictSupplier && !this.newWhoResp) {
            $("#newAssigneeId").css("border-color", "red");
            this.errorShow = true;
            return;
        }

        this.openedReassignModal = false;
        ($(this.reassignModel.nativeElement) as any).modal('hide');
        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
            this.getAppIds();
        } else {
            this.reassign();
        }
    }

    reassign() {
        this.reassignParams = {
            "newWhoResp": this.newWhoResp,
            "reassignComntText": this.reassignComntText,
            "ccLoginId": this.ccLoginId
        };
        if (this.fromModuleScreen) {
            this.onReassign.emit(this.reassignParams);
        }
        // switch (this.fromModuleScreen) {

        //     case "NC":
        //     case "NC_APPROVALS":
        //     case "NC_APPROVALS_NO_DEFAULT":
        //         this.parentScope.reassignNc(this.newWhoResp, this.reassignComntText, this.ccLoginId);
        //         break;
        //     case "CH":
        //     case "CH_APPROVALS":
        //         this.parentScope.reassignCh(this.newWhoResp, this.reassignComntText, this.ccLoginId);
        //         break;
        //     case "CA":
        //         this.parentScope.reassignCa(this.newWhoResp, this.reassignComntText, this.ccLoginId);
        //         break;
        //     case "AM":
        //         this.parentScope.reassignAm(this.newWhoResp, this.reassignComntText);
        //         break;
        //     case "SI":
        //         this.parentScope.reassignSi(this.newWhoResp, this.reassignComntText);
        //         break;
        //     case "DM_CATEGORY_APPROVALS_NOTIFICATION":
        //         this.parentScope.reassignPersonGroup(this.newWhoResp, this.reassignComntText);
        //         break;
        //     case "PLANNING_APPROVAL_TYPE":
        //         this.parentScope.reassignPersonGroup(this.newWhoResp, this.reassignComntText);
        //         break;
        //     case "MASS_CA_NC_COMM":
        //         this.parentScope.setAssignToValue(this.newWhoResp);
        //         break;
        //     case "APQ":
        //         this.parentScope.reassignApq(this.newWhoResp, this.reassignComntText, this.ccLoginId);
        //         break;
        //     case "RSK":
        //         this.parentScope.reassignRsk(this.newWhoResp, this.reassignComntText, this.ccLoginId);
        //         break;
        //     case "FME":
        //         this.parentScope.reassignFme(this.newWhoResp, this.reassignComntText, this.ccLoginId);
        //         break;
        //     case "CM":
        //         this.parentScope.reassignCm(this.newWhoResp, this.reassignComntText, this.ccLoginId);
        //         break;
        // }
    }

    assigneeGridClickOK() {
        let rows: AssigneeRecordDataDTO[] = this.findFormGridComponent.getSelectedRows();
        let assigneeRowData = rows[0];
        let multiResults: ReassignFindFormPersonApprovalEvent = [];
        if (assigneeRowData) {
            this.PersonApprovalFindFormComponent.hideFindForm();
            if (this.searchBy == "apprGroup" && assigneeRowData.apprGrp ) {
                for (let i = 0; i < rows.length; i++) {
                    let row = rows[i];
                    multiResults.push({ "approver": row.apprGrp, "businessUnit": row.businessUnit });
                }
                this.newWhoResp = assigneeRowData.apprGrp;
            } else {
                for (let i = 0; i < rows.length; i++) {
                    let row = rows[i];
                    multiResults.push({ "approver": row.loginId, "businessUnit": row.businessUnit });
                }
                if (this.isFromCC) {
                    this.ccLoginId = assigneeRowData.loginId;
                    $("#ccLoginId").css("border-color", "");
                    this.isNewAssigneeValid = this.newWhoResp ? true : false;
                    this.errorShow2 = false;
                } else {
                    this.newWhoResp = assigneeRowData.loginId;
                }
            }
            if (this.fromModuleScreen.startsWith("QB-")) {
                this.parentScope.approvalGroupFindFormGridClickOK(multiResults);
                return;
            }
            if (this.fromModuleScreen == "DM_RELEASE") {
                this.parentScope.approvalGroupClickOk(this.newWhoResp);
                return;
            }
            if (this.fromModuleScreen == "MASS_DOC_REASSIGNMENT" || this.fromModuleScreen == "DM_ESC") {
                let assignedToValue = "";
                if (this.searchBy == "person" || this.searchBy == 'commCode' || this.searchBy == 'endUsePartOrModelNum') {
                    assignedToValue = assigneeRowData.loginId;
                } else if (this.searchBy == "apprGroup") {
                    assignedToValue = assigneeRowData.apprGrp;
                }
                this.parentScope.approvalGroupFindFormGridClickOK(assignedToValue);
                return;
            }
            this.validateAssignee().then( () => {
                $("#newAssigneeId").css("border-color", "");
                this.errorShow = false;
                if (this.fromModuleScreen == "AM_IDENTIFICATION" || this.fromModuleScreen == "AM_IDENTIFICATION_ASSIGN_TO" ||this.fromModuleScreen == "GT_PROCESS") {
                    this.parentScope.setValueFromAssigneeFindForm(this.newWhoResp);
                    // angular.element('#findAssigneeModel').modal('hide');
                } else if (this.fromModuleScreen == 'LOGIN_OR_APPROVAL_GROUP' || this.parentScope?.isAddingApprovalGroupRelation) {
                    // let dataGridApp = getGridInstance(this.assigneeListGridContainer);
                    // let selectedRows = dataGridApp.getSelectedRowsData();
                    this.parentScope.approvalGroupFindFormGridClickOK(rows);
                } else if (typeof this.parentScope.isCreateApprovalGroup === 'function' ? this.parentScope.isCreateApprovalGroup() : this.parentScope.isCreateApprovalGroup) {
                    if (this.fromModuleScreen == "CA_APPROVALS" || this.fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createCAApprovalGroup(this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "NC_APPROVALS" || this.fromModuleScreen == "NC_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createNCApprovalGroup(this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "CH_APPROVALS") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createCHApprovalGroup(this.newWhoResp, this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "CM_APPROVAL") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createCMApprovalGroup(this.newWhoResp, this.newWhoResp);
                        }
                    }
                } else if (typeof this.parentScope.addApprovalGrp === 'function' ? this.parentScope.addApprovalGrp() : this.parentScope.addApprovalGrp) {
                    if (this.fromModuleScreen == "CA_APPROVALS" || this.fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") {
                        this.parentScope.createCAApprovalGroup(this.newWhoResp);
                    } else if (this.fromModuleScreen == "NC_APPROVALS" || this.fromModuleScreen == "NC_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createNCApprovalGroup(this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "CH_APPROVALS") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createCHApprovalGroup(this.newWhoResp, this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "DM_APPROVALS") {
                        this.parentScope.approvalGroupClickOk(this.newWhoResp);
                    } else if (this.fromModuleScreen == "APQ_APPROVAL") {
                        this.parentScope.createApqApprovalGroup(this.newWhoResp);
                    } else if (this.fromModuleScreen == "FME_APPROVAL") {
                        this.parentScope.createFmeApprovalGroup(this.newWhoResp);
                    } else if (this.fromModuleScreen == "CM_APPROVAL") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createCMApprovalGroup(this.newWhoResp, this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "RSK_APPROVAL") {
                        this.parentScope.createRskApprovalGroup(this.newWhoResp);
                    }
                } else if (this.fromModuleScreen == "NC_TYPE_APPR" || this.fromModuleScreen == 'ESC_LIMIT_EXC_CONTACT' || this.fromModuleScreen == "LOGIN_ID" || this.fromModuleScreen == "DM_TYPE_APPR" || this.fromModuleScreen == "PLANNING_APPROVAL_TYPE" || this.fromModuleScreen == "DM_RELEASE") {
                    // angular.element('#findAssigneeModel').modal('hide');
                    this.parentScope.approvalGroupClickOk(this.newWhoResp);
                } else if (this.fromModuleScreen == "APPROVAL_FIND_FORM") {
                    // angular.element('#findAssigneeModel').modal('hide');
                    this.onOkClicked.emit(assigneeRowData);
                } else if (this.fromModuleScreen == 'RI') {
                    this.parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                    // angular.element('#findAssigneeModel').modal('hide');
                } else if (this.fromModuleScreen == 'RI_ASSIGN') {
                    if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                        this.getAppIds();
                    } else {
                        this.parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                        // angular.element('#findAssigneeModel').modal('hide');
                    }
                } else if (this.fromModuleScreen == 'DM_VOID_DOCUMENT' || this.fromModuleScreen == 'FME_VOID_DOCUMENT' || this.fromModuleScreen == "CA_TYPE" || this.fromModuleScreen == "CM_TYPE") {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (this.fromModuleScreen == 'DM') {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (this.fromModuleScreen == 'DM_REASSIGN_CC') {
                    this.parentScope.loginIdFindFormGridClickOK([{loginId: this.ccLoginId}]);
                } else if (this.fromModuleScreen == 'DM_OWNER') {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (this.fromModuleScreen == "DM_DEPT_TO_APPROVAL") {
                    this.parentScope.approverFindFormGridClickOK(multiResults);
                    // angular.element('#findAssigneeModel').modal('hide');
                } else if (this.fromModuleScreen == "NC_TYPE_FIELD") {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (this.fromModuleScreen == "DM_CATEGORY_APPROVALS_NOTIFICATION") {
                    this.parentScope.reassignPersonGroup(this.newWhoResp);
                } else if (this.fromModuleScreen == "SINGLE_LOGIN_OR_APPROVAL_GROUP") {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else {
                    if (this.newWhoResp) {
                        this.setNewWhoRespName(assigneeRowData);
                        this.isNewAssigneeValid = true;
                    }
                    // Bug 2673315: flush pending bindings before jQuery shows the modal, otherwise the
                    // OK button renders with its stale [disabled]=true from when isNewAssigneeValid was false.
                    this.cdr.detectChanges();
                    ($(this.reassignModel.nativeElement) as any).modal('show');
                    this.isFromCC = false;
                }
                this.isFromCC = false;
            } );
        }
    }

    setNewWhoRespName(assigneeRowData: AssigneeRecordDataDTO): void {
        this.newWhoRespName = '';
        if (this.newWhoResp == this.newWhoResp.toUpperCase()) {
            this.newWhoRespName = assigneeRowData.groupName ?? '';
        } else {
            this.newWhoRespName = assigneeRowData.firstName ? assigneeRowData.firstName + ' ' : '';
            this.newWhoRespName += assigneeRowData.lastName ?? '';
        }
        if (!this.newWhoRespName) {
            this.newWhoRespName = this.newWhoResp;
        }
    }

    assigneeGridClickCancel() {
        if(this.openedReassignModal) {
            ($(this.reassignModel.nativeElement) as any).modal('show');
        }
    }
    getAppIds() {
        this.approvalIdsComponent.getAppIds(this.appGroup).then(()=>{
            this.approvalIdsComponent.showFindForm();
        });
    }

    clearFields() {
        this.newWhoResp = "";
        this.newWhoRespName = "";
        this.ccLoginId = "";
        this.reassignComntText = "";
        this.isNewAssigneeValid = false;
        this.errorShow = false;
        this.initializeValues();
    }

    emptySupplier() {
        return isNullOrEmpty(this.assigneeFindForm.supplier);
    }

    restrictedUser() {
        return this.userData.restrictSupplier ? true : false;
    }

    clickAddSupplier() {
        this.assigneeFindForm.approvalsSupplierNumber = this.assigneeFindForm.supplier;
        this.assigneeFindForm.approvalsSiteCode = this.assigneeFindForm.siteCode;
    }

    getContactDetails() {
        this.contactList = [];
        this.assigneeFindForm.secondaryCustomerLoginId = '';
        this.assigneeFindForm.secondaryCustomerFirstName = '';
        this.assigneeFindForm.secondaryCustomerLastName = '';
        this.assigneeFindForm.primaryCustomerLoginId = '';
        this.assigneeFindForm.primaryCustomerFirstName = '';
        this.assigneeFindForm.primaryCustomerLastName = '';
        this.assigneeFindForm.primaryOrSecondary = '';
        this.disablePrimary = true;
        this.disableSecondary = true;
        let params = {
            "supplier":     this.assigneeFindForm.supplier,
            "siteCode":     this.assigneeFindForm.siteCode,
            "businessUnit": this.userData.businessUnit,
        };
        this.angularDataService.getDefaultContactsWithNames(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.contactList = data.contactList ? data.contactList : [];
                if (this.contactList.length == 0) {
                    this.messageDialogBoxService.show(this.lang()?.NO_CONTACT_FOR_REASSIGN, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.findAssigneeModalClickCancel();
                    });
                } else {
                    if (this.contactList.length > 1 || !this.contactList[0].primary) {
                        let index = this.contactList[0].primary ? 1 : 0;
                        this.assigneeFindForm.secondaryCustomerLoginId = this.contactList[index].id;
                        this.assigneeFindForm.secondaryCustomerFirstName = this.contactList[index].firstName;
                        this.assigneeFindForm.secondaryCustomerLastName = this.contactList[index].lastName;
                        this.assigneeFindForm.primaryOrSecondary = 'secondary';
                        this.disableSecondary = false;
                    }
                    if (this.contactList[0].primary) {
                        this.assigneeFindForm.primaryCustomerLoginId = this.contactList[0].id;
                        this.assigneeFindForm.primaryCustomerFirstName = this.contactList[0].firstName;
                        this.assigneeFindForm.primaryCustomerLastName = this.contactList[0].lastName;
                        this.assigneeFindForm.primaryOrSecondary = 'primary';
                        this.disablePrimary = false;
                    }
                }
            }
        });
    }

    clickCustomContact() {
        if (isNullOrEmpty(this.assigneeFindForm.primaryOrSecondary)) {
            this.getContactDetails();
        }
    }

    /**
     * previously was openReassignModal(parentType, pageScope, fromModule, showCCLoginFld) {
     * parentType now needs to be provided as input
     * showCCLoginFld now needs to be provided as input
     * pageScope now changed to parentScope and needs to be provided as input.
     *
     * Note that, now on clicking ok will not trigger any parent method. The output method onReassign needs to be used
     *
     * @param multiSelect
     */
    openReassignModal(multiSelect?: boolean, supplierRestObj?: SupplierRestrictOptions, isApproval?: boolean) {
        this.openedReassignModal = true;
        ($(this.reassignModel.nativeElement) as any).modal('show');
        this.multiSelect = multiSelect ? multiSelect : false;
        this.isApproval = isApproval ? isApproval : false;
        this.supplierRestObj = supplierRestObj ?? this.supplierRestObj;
        this.clearFields();
        this.findAssignee(false);
        this.parentType = this.parentType ? lodash.cloneDeep(this.parentType) : {};
        let modules = [ 'NC', 'CA', 'APQ', 'RSK', 'FME', 'CH', 'CM' ];
        if (modules.includes(this.fromModuleScreen)) {
            this.showCCLoginFld = this.showCCLoginFld ? true : false;
        } else {
            this.showCCLoginFld = false;
        }
        $("#reassignCmntTextArea").css("border-color", "");
        switch (this.fromModuleScreen) {
            case "NC":
                if (this.parentScope.ncType.reasCmntPrmpt != 'T') {
                    $('#commentSection').hide();
                } else {
                    $('#commentSection').show();
                }
                break;
            case "NC_TYPE_FIELD":
                $('#commentSection').hide();
                break;
            case "CA":
                if (this.parentScope.caType.reasCmntPrmpt != 'T') {
                    $('#commentSection').hide();
                } else {
                    $('#commentSection').show();
                }
                break;
            case "CH":
                if (this.parentScope.chTypeObject.reasCmntPrmpt != 'T') {
                    $('#commentSection').hide();
                } else {
                    $('#commentSection').show();
                }
                break;
            case "APQ":
                if (this.parentType.reasCmntPrmpt == 'T') {
                    $('#commentSection').show();
                } else {
                    $('#commentSection').hide();
                }
                break;
            case "RSK":
                if (this.parentType.reasCmntPrmpt == 'T') {
                    $('#commentSection').show();
                } else {
                    $('#commentSection').hide();
                }
                break;
            case "FME":
                if (this.parentType.reasCmntPrmpt == 'T') {
                    $('#commentSection').show();
                } else {
                    $('#commentSection').hide();
                }
                break;
            case "CM":
                if (this.parentType.reasCmntPrmpt == 'T') {
                    $('#commentSection').show();
                } else {
                    $('#commentSection').hide();
                }
                break;
            case "AM":
            case "SI":
            case "RI":
            case "DM":
            case "MASS_CA_NC_COMM":
            case "DM_CATEGORY_APPROVALS_NOTIFICATION":
                $('#commentSection').hide();
                break;
            default:
                break;
        }
        this.styleCommentSection();
        this.assigneeModelClickCancel();
    }

    styleCommentSection(): void {
        if (this.parentType.forceReassignComment == 'T') {
            this.showReassignCommentRequired = true;
            $("#reassignCmntTextArea").css("border-color", "red");
        } else {
            this.showReassignCommentRequired = false;
            $("#reassignCmntTextArea").css("border-color", "");
        }
    }

    approvalIdsOkClick(data) {
        let assigneeRowData = data[0];
        if (assigneeRowData) {
            // angular.element('#approvalIds').modal('hide');
            this.newWhoResp = assigneeRowData.loginid;
            switch (this.fromModuleScreen) {
                case "NC_APPROVALS":
                case "NC_APPROVALS_NO_DEFAULT":
                    if ((typeof this.parentScope.addApprovalGrp === 'function' ? this.parentScope.addApprovalGrp() : this.parentScope.addApprovalGrp) || (typeof this.parentScope.isCreateApprovalGroup === 'function' ? this.parentScope.isCreateApprovalGroup() : this.parentScope.isCreateApprovalGroup)) {
                        this.parentScope.createNCApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "CH_APPROVALS":
                    if ((typeof this.parentScope.addApprovalGrp === 'function' ? this.parentScope.addApprovalGrp() : this.parentScope.addApprovalGrp) || (typeof this.parentScope.isCreateApprovalGroup === 'function' ? this.parentScope.isCreateApprovalGroup() : this.parentScope.isCreateApprovalGroup)) {
                        this.parentScope.createCHApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "CA_APPROVALS":
                case "CA_APPROVALS_NO_DEFAULT":
                    if ((typeof this.parentScope.addApprovalGrp === 'function' ? this.parentScope.addApprovalGrp() : this.parentScope.addApprovalGrp) || (typeof this.parentScope.isCreateApprovalGroup === 'function' ? this.parentScope.isCreateApprovalGroup() : this.parentScope.isCreateApprovalGroup)) {
                        this.parentScope.createCAApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "MASS_CA_NC_COMM":
                    this.parentScope.setAssignToValue(this.newWhoResp);
                    break;
                case "RI_ASSIGN":
                    this.parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                    break;
                case "CM_APPROVAL":
                    if ((typeof this.parentScope.addApprovalGrp === 'function' ? this.parentScope.addApprovalGrp() : this.parentScope.addApprovalGrp) || (typeof this.parentScope.isCreateApprovalGroup === 'function' ? this.parentScope.isCreateApprovalGroup() : this.parentScope.isCreateApprovalGroup)) {
                        this.parentScope.createCMApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                default:
                    this.reassign();
                    break;
            }
        }
    }
    clickFindCommodity() {
        this.commodityFindFormComponent.showFindForm();
    }
    clickCommodityOkFunction(rows) {
        this.assigneeFindForm.commodityCode = rows[0].commRefNum;
    }
    modelNumberGridClickOK(rows: GModelNumber[]) {
        this.assigneeFindForm.endUsePartNum = rows[0].modelNumber;
    }
    clickFindModel() {
        this.modelNumberFindFormComponent.showFindForm();
    }

    initializeValues(): void {
        this.hideSearchOn = false;
        this.searchBy = "person";
        this.assigneeFindForm = {};
        this.assigneeFindForm.supplier = this.supplierRestObj?.supplier;
        this.assigneeFindForm.siteCode =  this.supplierRestObj?.siteCode;
        this.includeInternalContact =  this.supplierRestObj?.includeInternalContact;
        this.forceCloseOperationWhenNoData =  this.supplierRestObj?.forceCloseOperationWhenNoData;
        if (this.userData.restrictSupplier) {
            this.searchBy = this.emptySupplier() ? "apprGroup" : "supplier";
            this.assigneeFindForm.approvalsSupplierNumber = this.assigneeFindForm.supplier;
            this.assigneeFindForm.approvalsSiteCode = this.assigneeFindForm.siteCode;
            const defaultContacts: SupplierContactDTO[] = this.parentScope?.domain?.defaultContacts;
            if (defaultContacts?.length && !this.newWhoResp) {
                this.newWhoResp = defaultContacts[0].id;
                this.newWhoRespName = defaultContacts[0].name;
                this.isNewAssigneeValid = true;
            }
        }
        if (this.approvalOnly) {
            this.searchBy = "apprGroup";
            this.hideSearchOn = true;
        }
        if (this.isFromCC) {
            this.searchBy = "person";
            this.hideSearchOn = true;
        } else {
            this.getDataFromParentScope();
        }
    }

    getDataFromParentScope(): void {
        this.getEndUsePartModelNumber();
    }

    getEndUsePartModelNumber(): void {
        let endUsePartNum = "";
        switch (this.fromModuleScreen) {
            case "NC":
                endUsePartNum = this.parentScope.ncRecord.ncModelNumber;
                break;
            case "CA":
                endUsePartNum = this.parentScope.caRecord.caModelNumber;
                break;
            default:
                break;
        }
        if (!isNullOrEmptyString(endUsePartNum)) {
            this.assigneeFindForm.endUsePartNum = endUsePartNum;
        }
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
    apprGrp?: string;
    approvalsSiteCode?: string;
    approvalsSupplierNumber?: string;
    primaryCustomerLoginId?: string;
    primaryOrSecondary?: string;
    secondaryCustomerLoginId?: string;
    primaryCustomerLastName?: string;
    primaryCustomerFirstName?: string;
    secondaryCustomerLastName?: string;
    secondaryCustomerFirstName?: string;
}

export type ReassignParams = {

    newWhoResp?: string,
    reassignComntText?: string,
    ccLoginId?: string
}

export type ReassignFindFormReassignEvent = ReassignParams

export type ReassignFindFormPersonApprovalEvent = {
    approver: string;
    businessUnit: string;
}[]

export type SupplierRestrictOptions = {
    supplier?: string;
    siteCode?: string;
    includeInternalContact?: boolean;
    forceCloseOperationWhenNoData?: boolean;
}
