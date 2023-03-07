// LINT_TAG 668E6EDAA945A14CE742680DD7DE87A85286B93FB89A7882C38828C3BFAF11D6
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../infoDrilldownForm/infoDrilldownForm.controller';
import { openCommodityFindForm } from '../commodityFindForm/commodityFindForm.controller';
import { openModelNumberFindForm } from '../modelNumberFindForm/modelNumberFindForm.controller';
import Enums from '../enums';

var parentScope = {};
var fromModuleScreen = "";
var viewApprovalGroupOnly = false;
var multiSelect = false;
var isApproval = false;
var funcModule = "";
var supplier = null;
var siteCode = null;
var includeInternalContact = false;
var showNoInternalContactsHint = false;
var timeout;
var thisScope;

class ReassigneeFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, dataService, $timeout, messageDialogBoxService) {
        this.name = 'assigneeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.assigneeListGridContainer = 'assigneeListGridContainer';
        this.assigneeListGridGenericName = 'reassignFindFormGrid';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.searchBy = "";
        this.showNoInternalContactsHintMessage = false;
        this.hideSearchOn = false;
        timeout = $timeout;
        thisScope = this;
        this.initialize();
    }

    initialize() {
        $('#reassignModel').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#reassignModel').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#reassignModel').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#reassignModel').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.assigneeListGridConfig = this.getAssigneeListGridConfig();
        this.loginIdMRUValues = this.dataService.getMRUList("loginIdMRU");
        this.approvalGroupMRUValues = this.dataService.getMRUList("approvalGroupMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.endUsePartNumMRUValues = this.dataService.getMRUList("endUsePartNumMRU");
        this.assigneeListGridData = [];
        this.assigneeFindForm = {};
        this.searchBy = 'person';
        this.isNewAssigneeValid = false;
        this.errorShow = false;
        this.showReassignCommentRequired = false;
    }

    clearFields() {
        this.newWhoResp = "";
        this.ccLoginId = "";
        this.reassignComntText = "";
        this.isNewAssigneeValid = false;
        this.errorShow = false;
        this.isFromCC = false;
    }

    loadContacts() {
        this.defaultContacts = parentScope.domain ? parentScope.domain.defaultContacts : null;
        if (!this.newWhoResp && this.defaultContacts && this.defaultContacts.length > 0) {
            this.newWhoResp = this.defaultContacts[0].id;
            this.isNewAssigneeValid = true;
        }
        return true;
    }

    clearAllAssigneeInfo(isFromCC) {
        this.assigneeFindForm = {};
        this.assigneeRowData = {};
        this.assigneeListGridData = {};
        this.appGroup = null;
        this.newWhoResp = isFromCC ? this.newWhoResp : null;
    }

    clearFieldsForAssigneeFindForm() {
        this.assigneeFindForm = {};
        this.assigneeRowData = {};
        this.assigneeListGridData = {};
    }

    findAssigneeModalClickCancel() {
        angular.element('#findAssigneeModel').modal('hide');
        if ((fromModuleScreen == "AM_IDENTIFICATION") || (fromModuleScreen == "AM_IDENTIFICATION_ASSIGN_TO") || (fromModuleScreen == "NC_APPROVALS") || (fromModuleScreen == "CH_APPROVALS") ||
            (fromModuleScreen == "CA_APPROVALS") || (fromModuleScreen == "NC_TYPE_APPR") || (fromModuleScreen == "APPROVAL_FIND_FORM") ||
            (fromModuleScreen == "DM_VOID_DOCUMENT") || (fromModuleScreen == "CH_APPROVALS") || (fromModuleScreen == "MASS_DOC_REASSIGNMENT") ||
            (fromModuleScreen == "FME_VOID_DOCUMENT") || (fromModuleScreen == "PLANNING_APPROVAL_TYPE") || (fromModuleScreen == "LOGIN_OR_APPROVAL_GROUP") ||
            (fromModuleScreen == "LOGIN_ID") || (fromModuleScreen == "DM_TYPE_APPR") || (fromModuleScreen == "DM_OWNER") || (fromModuleScreen == "NC_TYPE_FIELD") || (fromModuleScreen == "DM_CATEGORY_APPROVALS_NOTIFICATION") ||
            (fromModuleScreen == "NC_APPROVALS_NO_DEFAULT") || (fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") || (fromModuleScreen == "APQ_APPROVAL") ||
            (fromModuleScreen == "FME_APPROVALS_NO_DEFAULT") || (fromModuleScreen == "FME_APPROVAL") || (fromModuleScreen == "FME_APPROVALS") ||
            (fromModuleScreen == "RSK_APPROVALS_NO_DEFAULT") || (fromModuleScreen == "RSK_APPROVAL") || (fromModuleScreen == "RSK_APPROVALS") || (fromModuleScreen == "CM_APPROVAL")) {
            angular.element('#reassignModel').modal('hide');
            if (fromModuleScreen == "CA_APPROVALS") {
                parentScope.createCAApprovalGroup(this.userData.loginId);
            } else if (fromModuleScreen == "NC_APPROVALS") {
                parentScope.createNCApprovalGroup(this.userData.loginId);
            } else if ((fromModuleScreen == "NC_APPROVALS_NO_DEFAULT" || fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") && parentScope.approvalGroupFindFormGridClickCancel) {
                parentScope.approvalGroupFindFormGridClickCancel();
            } else if (fromModuleScreen == "APQ_APPROVAL") {
                parentScope.approvalGroupFindFormGridClickCancel();
            } else if (fromModuleScreen == "CM_APPROVAL") {
                parentScope.approvalGroupFindFormGridClickCancel();
            }
        } else if (fromModuleScreen.startsWith("QB-") || fromModuleScreen == "SINGLE_LOGIN_OR_APPROVAL_GROUP") {
            if (parentScope.approvalGroupFindFormGridClickCancel) {
                parentScope.approvalGroupFindFormGridClickCancel();
            }
        } else {
            angular.element('#reassignModel').modal('show');
        }
        this.isFromCC = false;
    }

    validateReassignmentUser() {
        if (this.searchBy == 'person' && this.assigneeFindForm.loginId && this.assigneeFindForm.loginId.length > 0 && (fromModuleScreen == "APQ" || fromModuleScreen == "AM" || fromModuleScreen == "CA" || fromModuleScreen == "CM" ||
        fromModuleScreen == "DM" || fromModuleScreen == "FME" || fromModuleScreen == "NC" || fromModuleScreen == "RSK" || fromModuleScreen == "AM_IDENTIFICATION_ASSIGN_TO")) {
            let validationParams = {};
            switch (fromModuleScreen) {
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
                        "supplier":                   parentScope.reassignmentSupplier,
                        "siteCode":                   parentScope.reassignmentSiteCode,
                        "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode
                    };

                    this.dataService.validateDocumentReassignmentUser(validationParams).then( data => {
                        if ( data.data.message ) {
                            this.warningMessage = data.data.message;
                            angular.element('#warningMessReassignForm').modal('show');
                        } else if (!data.data.valid) {
                            this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                            angular.element('#warningMessReassignForm').modal('show');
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
                        "dmsn":                       parentScope.domain.dmData.dmRecord.dmsn
                    };

                    this.dataService.validateDmDocumentReassignmentUser(validationParams).then( data => {
                        if ( data.data.message ) {
                            this.warningMessage = data.data.message;
                            angular.element('#warningMessReassignForm').modal('show');
                        } else if (!data.data.valid) {
                            this.warningMessage = this.vari[0].INVALID_REASSIGNMENT;
                            angular.element('#warningMessReassignForm').modal('show');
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

    queryToFindAssignee() {
        angular.element('#approvalGroupListTab').trigger('click');
        this.assigneeRowData = {};
        let apprGroup;
        this.assigneeFindForm.includeInternalContact = includeInternalContact;
        this.showNoInternalContactsHintMessage = showNoInternalContactsHint;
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
            "searchBySupplier":                this.searchBy == 'supplier' ? true : false,
            "searchByCustomerContact":         this.searchBy == 'customerContact' ? true : false,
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
            "includeInternalContact":          this.restrictedUser() ? '' : this.assigneeFindForm.includeInternalContact,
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
        this.dataService.findAssigneeList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessReassignForm').modal('show');
                // this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.assigneeListGridData = data.data.assigneeRecordList;
                if ((!this.assigneeListGridData || this.assigneeListGridData.length == 0) && this.forceCloseOperationWhenNoData) {
                    angular.element('#findAssigneeModel').modal('hide');
                    this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                    angular.element('#warningMessReassignForm').modal('show');
                    // this.messageDialogBoxService.show(this.vari[0].NO_CONTACT_FOR_REASSIGN, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                if (fromModuleScreen == "LOGIN_ID" || this.searchBy === 'person' ) {
                    this.assigneeListGridData = this.assigneeListGridData.filter(function (row) {
                        return row.loginId ? true : false;
                    });
                /* Filters out MBU Planning Approval Types from results to be displayed in find form if query from CBU TWJ-7884 */
                } else if (fromModuleScreen == "PLANNING_APPROVAL_TYPE" && (this.userData && this.userData.businessUnitObj && this.userData.businessUnitObj.buIsMasterBu == "F")) {
                    let currentBusinessUnit = this.userData.businessUnit;
                    this.assigneeListGridData = this.assigneeListGridData.filter(bu => bu.businessUnit == currentBusinessUnit);
                } else if (viewApprovalGroupOnly || this.searchBy === 'apprGroup') {
                    this.assigneeListGridData = this.assigneeListGridData.filter(function (row) {
                        return row.apprGrp ? true : false;
                    });
                }
            }
            setTimeout(() => {
                $('#assgineeGridClickOK').focus();
            }, 500);
        });
    }

    getAssigneeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = [];
        gridConfig.columns = this.getAssigneeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.assigneeListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.assigneeListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.assigneeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.assigneeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.assigneeRowData = e.data;
                // setTimeout(() => {
                //     $('#assgineeGridClickOK').focus();
                // }, 500);
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.assigneeGridClickOK();
                    }, 0);
                }
            }
        };
        gridConfig.stateStoring = {
            "enabled":       true,
            "savingTimeout": 5000,
            "type":          'custom',
            "customLoad":    () => {
                return this.dataService.getGridLayout( this.dataService.getUser(), this.assigneeListGridGenericName, null );
            },
            "customSave": ( e ) => {
                return this.dataService.setGridLayout( this.dataService.getUser(), this.assigneeListGridGenericName, null, e );
            }
        };
        return gridConfig;
    }

    drilldownLoginId(index) {
        let datagrid = getGridInstance(this.assigneeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.loginId, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownApprovalGroup(index) {
        let datagrid = getGridInstance(this.assigneeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.apprGrp, this.vari[0].APPROVAL_GROUP, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownFormLoginId() {
        this.viewInfoDrilldown(this.assigneeFindForm.loginId, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownFormApprovalGroup() {
        this.viewInfoDrilldown(this.assigneeFindForm.apprGrp, this.vari[0].APPROVAL_GROUP, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    getAssigneeListGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang.LOGIN_ID,
                "cellTemplate": (container, options) => {
                    if (options.data.loginId) {
                        container.append(`${options.data.loginId} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownLoginId(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'apprGrp',
                "caption":      lang.APPROVAL_GROUP,
                "cellTemplate": (container, options) => {
                    if (options.data.apprGrp) {
                        container.append(`${options.data.apprGrp} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownApprovalGroup(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   lang.EMAIL,
            },
            {
                "alignment": 'center',
                "dataField": 'groupName',
                "caption":   lang.GRP_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'forceLoginIdUse',
                "caption":   lang.FORCE_LOGINID_USE,
            },
            {
                "alignment": 'center',
                "dataField": 'telephone',
                "caption":   lang.TELEPHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'titleOccupation',
                "caption":   lang.TITLE_OCCUPATION,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentCode',
                "caption":   lang.DEPARTMENT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentName',
                "caption":   lang.DEPARTMENT_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'departmentNumber',
                "caption":   lang.DEPARTMENT_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   lang.MODEL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'commodityCode',
                "caption":   lang.COMMODITY_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'ncEscalationEmailUser',
                "caption":   lang.NC_ESCALATION_EMAIL_USER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    reassignCmntOkClick() {
        this.showReassignCommentRequired = false;
        $("#reassignCmntTextArea").css("border-color", "");
        if (fromModuleScreen == "NC" && parentScope.ncType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (fromModuleScreen == "CH" && parentScope.chType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (fromModuleScreen == "CA" && parentScope.caType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (fromModuleScreen == "APQ" && thisScope.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (fromModuleScreen == "RSK" && thisScope.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                if (thisScope.parentType.reasCmntPrmpt == 'T') {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING;
                    angular.element('#warningMessReassignForm').modal('show');
                }
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (fromModuleScreen == "FME" && thisScope.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                if (thisScope.parentType.reasCmntPrmpt == 'T') {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING;
                    angular.element('#warningMessReassignForm').modal('show');
                }
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (fromModuleScreen == "CM" && thisScope.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        }
        if (!this.userData.restrictSupplier && !this.newWhoResp) {
            $("#newAssigneeId").css("border-color", "red");
            this.errorShow = true;
            return;
        }

        angular.element('#reassignModel').modal('hide');
        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
            this.getAppIds();
        } else {
            this.reassign();
        }
    }

    getModuleForScreenName(moduleScreenName) {
        let result = "";
        switch (moduleScreenName) {
            case "NC_TYPE_FIELD":
                result = 'NC';
                break;
            default:
                result = moduleScreenName;
        }
        return result;
    }

    getAppIds() {
        let params = {
            "approvalGroup": this.appGroup.approvalGroup,
            "businessUnit":  this.userData.businessUnit,
            "module":        this.getModuleForScreenName(funcModule),
            "approval":      isApproval
        };
        this.dataService.getApprGroupsIds(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessReassignForm').modal('show');
                // this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.approvalGroupRelOverview && data.data.approvalGroupRelOverview.length > 0) {
                    this.approvalIdsListGridContainer = 'approvalIdsListGridContainer';
                    this.approvalIdsListGridConfig = this.getApprovalIdsListGridConfig();
                    this.approvalIdsListGridData = data.data.approvalGroupRelOverview;
                    angular.element('#approvalIds').modal('show');
                } else {
                    this.warningMessage = this.vari[0].INVALID_APPROVAL_SETUP;
                    angular.element('#warningMessReassignForm').modal('show');
                    // this.messageDialogBoxService.show("INVALID_APPROVAL_SETUP", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    getApprovalIdsListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = [];
        gridConfig.columns = this.getApprovalIdsListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            getGridInstance(this.approvalIdsListGridContainer).option('selection.mode', 'single');
            var dataGrid = getGridInstance(this.approvalIdsListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.assigneeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.assigneeRowData = e.data;
            }
        };
        return gridConfig;
    }

    getApprovalIdsListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   lang.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'personnelTitle',
                "caption":   lang.PERSONNEL_TITLE,
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   lang.TELEPHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   lang.TELEPHONE_NUMBER_EXTENSION,
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   lang.EMAIL,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    approvalIdsOkClick() {
        var dataGrid = getGridInstance(this.approvalIdsListGridContainer);
        let assigneeRowData = dataGrid.getSelectedRowsData()[0];
        if (assigneeRowData) {
            angular.element('#approvalIds').modal('hide');
            this.newWhoResp = assigneeRowData.loginid;
            switch (fromModuleScreen) {
                case "NC_APPROVALS":
                case "NC_APPROVALS_NO_DEFAULT":
                    if (parentScope.addApprovalGrp || parentScope.isCreateApprovalGroup) {
                        parentScope.createNCApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "CH_APPROVALS":
                    if (parentScope.addApprovalGrp || parentScope.isCreateApprovalGroup) {
                        parentScope.createCHApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "CA_APPROVALS":
                case "CA_APPROVALS_NO_DEFAULT":
                    if (parentScope.addApprovalGrp || parentScope.isCreateApprovalGroup) {
                        parentScope.createCAApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "MASS_CA_NC_COMM":
                    parentScope.setAssignToValue(this.newWhoResp);
                    break;
                case "RI_ASSIGN":
                    parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                    break;
                default:
                    this.reassign();
                    break;
            }
        }
    }

    approvalIdsCancelClick() {
        //added in cancel incase user does not see login id they want to assign to
        angular.element('#approvalIds').modal('hide');
        angular.element('#findAssigneeModel').modal('show');
        angular.element('#approvalGroupQueryTab').trigger('click');
    }

    commentTextChanged() {
        if ((fromModuleScreen == "NC" && parentScope.ncType.reasCmntPrmpt == 'T') || (fromModuleScreen == "CH" && parentScope.chType.reasCmntPrmpt == 'T') || (fromModuleScreen == "CA" && parentScope.caType.reasCmntPrmpt == 'T')) {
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
        $("#newAssigneeId").css("border-color", "");
        angular.element('#reassignModel').modal('hide');
        if (this.fromModuleScreen == "MASS_CA_NC_COMM" || this.fromModuleScreen == "APQ" || this.fromModuleScreen == "FME" || this.fromModuleScreen == "CM") {
            parentScope.cancelReassignModal();
        } else if (parentScope.cancelReassignModal) {
            parentScope.cancelReassignModal();
        }
    }

    findAssignee(isFromCC) {
        this.clearAllAssigneeInfo(isFromCC);
        angular.element('#reassignModel').modal('hide');
        angular.element('#findAssigneeModel').modal('show');
        angular.element('#approvalGroupQueryTab').trigger('click');
        this.isFromCC = false;
        this.hideSearchOn = false;
        if (isFromCC) {
            this.searchBy = "person";
            this.hideSearchOn = true;
            this.isFromCC = true;
        }
    }

    assigneeGridClickOK() {
        var dataGrid = getGridInstance(this.assigneeListGridContainer);
        if (!dataGrid) {
            return;
        }
        let rows = dataGrid.getSelectedRowsData();
        let assigneeRowData = rows[0];
        let multiResults = [];
        if (assigneeRowData) {
            angular.element('#findAssigneeModel').modal('hide');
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
            if (fromModuleScreen.startsWith("QB-")) {
                parentScope.approvalGroupFindFormGridClickOK(multiResults);
                return;
            }
            this.validateAssignee().then( () => {
                $("#newAssigneeId").css("border-color", "");
                this.errorShow = false;
                if (fromModuleScreen == "AM_IDENTIFICATION" || fromModuleScreen == "AM_IDENTIFICATION_ASSIGN_TO" || fromModuleScreen == "GT_PROCESS") {
                    parentScope.setValueFromAssigneeFindForm(this.newWhoResp);
                    angular.element('#findAssigneeModel').modal('hide');
                } else if (fromModuleScreen == 'LOGIN_OR_APPROVAL_GROUP' || parentScope.isAddingApprovalGroupRelation) {
                    let dataGridApp = getGridInstance(this.assigneeListGridContainer);
                    let selectedRows = dataGridApp.getSelectedRowsData();
                    parentScope.approvalGroupFindFormGridClickOK(selectedRows);
                } else if (parentScope.isCreateApprovalGroup) {
                    if (fromModuleScreen == "CA_APPROVALS" || fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            parentScope.createCAApprovalGroup(this.newWhoResp);
                        }
                    } else if (fromModuleScreen == "NC_APPROVALS" || fromModuleScreen == "NC_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            parentScope.createNCApprovalGroup(this.newWhoResp);
                        }
                    } else if (fromModuleScreen == "CH_APPROVALS") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            parentScope.createCHApprovalGroup(this.newWhoResp, this.newWhoResp);
                        }
                    }
                } else if (parentScope.addApprovalGrp) {
                    if (fromModuleScreen == "CA_APPROVALS" || fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") {
                        parentScope.createCAApprovalGroup(this.newWhoResp);
                    } else if (fromModuleScreen == "NC_APPROVALS" || fromModuleScreen == "NC_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            parentScope.createNCApprovalGroup(this.newWhoResp);
                        }
                    } else if (fromModuleScreen == "CH_APPROVALS") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            parentScope.createCHApprovalGroup(this.newWhoResp, this.newWhoResp);
                        }
                    } else if (fromModuleScreen == "DM_APPROVALS") {
                        parentScope.approvalGroupClickOk(this.newWhoResp);
                    } else if (fromModuleScreen == "APQ_APPROVAL") {
                        parentScope.createApqApprovalGroup(this.newWhoResp);
                    } else if (fromModuleScreen == "FME_APPROVAL") {
                        parentScope.createFmeApprovalGroup(this.newWhoResp);
                    } else if (fromModuleScreen == "CM_APPROVAL") {
                        parentScope.createCmApprovalGroup(this.newWhoResp);
                    } else if (fromModuleScreen == "RSK_APPROVAL") {
                        parentScope.createRskApprovalGroup(this.newWhoResp);
                    }
                } else if (fromModuleScreen == "NC_TYPE_APPR" || fromModuleScreen == 'ESC_LIMIT_EXC_CONTACT' || fromModuleScreen == "LOGIN_ID" || fromModuleScreen == "DM_TYPE_APPR" || fromModuleScreen == "PLANNING_APPROVAL_TYPE" || fromModuleScreen == "DM_RELEASE") {
                    angular.element('#findAssigneeModel').modal('hide');
                    parentScope.approvalGroupClickOk(this.newWhoResp);
                } else if (fromModuleScreen == "APPROVAL_FIND_FORM") {
                    angular.element('#findAssigneeModel').modal('hide');
                    parentScope.approvalGroupClickOk(assigneeRowData);
                } else if (fromModuleScreen == 'RI') {
                    parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                    angular.element('#findAssigneeModel').modal('hide');
                } else if (fromModuleScreen == 'RI_ASSIGN') {
                    if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                        this.getAppIds();
                    } else {
                        parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                        angular.element('#findAssigneeModel').modal('hide');
                    }
                } else if (fromModuleScreen == 'DM_VOID_DOCUMENT' || fromModuleScreen == 'FME_VOID_DOCUMENT' || fromModuleScreen == "CA_TYPE" || fromModuleScreen == "CM_TYPE") {
                    parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (fromModuleScreen == 'DM') {
                    parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (fromModuleScreen == 'DM_OWNER') {
                    parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (fromModuleScreen == "MASS_DOC_REASSIGNMENT" || fromModuleScreen == "DM_ESC") {
                    let assignedToValue = "";
                    if (assigneeRowData) {
                        if (this.searchBy == "person") {
                            assignedToValue = assigneeRowData.loginId;
                        } else if (this.searchBy == "apprGroup") {
                            assignedToValue = assigneeRowData.apprGrp;
                        }
                    }
                    parentScope.approvalGroupFindFormGridClickOK(assignedToValue);
                    angular.element('#findAssigneeModel').modal('hide');
                } else if (fromModuleScreen == "DM_DEPT_TO_APPROVAL") {
                    parentScope.approverFindFormGridClickOK(multiResults);
                    angular.element('#findAssigneeModel').modal('hide');
                } else if (fromModuleScreen == "NC_TYPE_FIELD") {
                    parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (fromModuleScreen == "DM_CATEGORY_APPROVALS_NOTIFICATION") {
                    parentScope.reassignPersonGroup(this.newWhoResp);
                } else if (fromModuleScreen == "SINGLE_LOGIN_OR_APPROVAL_GROUP") {
                    parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else {
                    if (this.newWhoResp) {
                        this.isNewAssigneeValid = true;
                    }
                    angular.element('#findAssigneeModel').modal('hide');
                    angular.element('#reassignModel').modal('show');
                    this.isFromCC = false;
                }
                this.clearFieldsForAssigneeFindForm();
            } );
        }
    }

    reassign() {
        switch (fromModuleScreen) {
            case "NC":
            case "NC_APPROVALS":
            case "NC_APPROVALS_NO_DEFAULT":
                parentScope.reassignNc(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "CH":
            case "CH_APPROVALS":
                parentScope.reassignCh(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "CA":
                parentScope.reassignCa(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "AM":
                parentScope.reassignAm(this.newWhoResp, this.reassignComntText);
                break;
            case "SI":
                parentScope.reassignSi(this.newWhoResp, this.reassignComntText);
                break;
            case "DM_CATEGORY_APPROVALS_NOTIFICATION":
                parentScope.reassignPersonGroup(this.newWhoResp, this.reassignComntText);
                break;
            case "PLANNING_APPROVAL_TYPE":
                parentScope.reassignPersonGroup(this.newWhoResp, this.reassignComntText);
                break;
            case "MASS_CA_NC_COMM":
                parentScope.setAssignToValue(this.newWhoResp);
                break;
            case "APQ":
                parentScope.reassignApq(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "RSK":
                parentScope.reassignRsk(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "FME":
                parentScope.reassignFme(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "CM":
                parentScope.reassignCm(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
        }
    }

    isSingleCase(value) {
        if (value == value.toUpperCase()) {
            return null;
        } else if (value == value.toLowerCase()) {
            return null;
        } else {
            return this.vari[0].INVALID_MIXED;
        }
    }

    validateAssignee() {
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
                this.warningMessage = msg;
                angular.element('#warningMessReassignForm').modal('show');
                // this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return this.dataService.validateAssignToData(params, true).then(data => {
                    if (data.data.message) {
                        parentScope.warningMessage = data.data.message;
                        $("#newAssigneeId").css("border-color", "red");
                        this.isNewAssigneeValid = false;
                        this.errorShow = true;
                        // this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        $("#newAssigneeId").css("border-color", "");
                        this.appGroup = data.data.appGroup;
                        this.isNewAssigneeValid = true;
                        this.errorShow = false;
                    }
                });
            }
        } else {
            return new Promise((resolve, reject) => {
                resolve([]);
            });
        }
    }

    validateCC() {
        let params = {
            "loginId": this.ccLoginId,
        };
        //check for mixed case, which is instant fail without the need for a server call.
        let msg = this.isSingleCase(this.ccLoginId);
        if (msg) {
            // parentScope.warningMessage = msg;
            $("#ccLoginId").css("border-color", "red");
            this.isNewAssigneeValid = false;
            this.errorShow2 = true;
            this.warningMessage = msg;
            angular.element('#warningMessReassignForm').modal('show');
            // this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            return this.dataService.validateAssignToData(params, true).then(data => {
                if (data.data.message) {
                    parentScope.warningMessage = data.data.message;
                    $("#ccLoginId").css("border-color", "red");
                    this.isNewAssigneeValid = false;
                    this.errorShow2 = true;
                    // this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    $("#ccLoginId").css("border-color", "");
                    // this.appGroup = data.data.appGroup;
                    this.isNewAssigneeValid = this.newWhoResp ? true : false;
                    this.errorShow2 = false;
                }
            });
        }
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    viewInfoDrilldown(value, caption, type) {
        //caption is the title for said drilldown
        if (!this.isNullOrEmpty(value) && type != null) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    clickFindCommodity() {
        angular.element("#commodityQuery").modal("show");
        openCommodityFindForm(this, false);
    }

    commodityFindFormGridClickOK(rows) {
        angular.element("#commodityQuery").modal("hide");
        this.assigneeFindForm.commodityCode = rows[0].commRefNum;
        angular.element('#approvalGroupQueryTab').trigger('click');
    }

    commodityFindFormClickCancel() {
        angular.element('#approvalGroupQueryTab').trigger('click');
    }

    clickFindModel() {
        angular.element("#modelNumberQuery").modal("show");
        openModelNumberFindForm(this, false);
    }

    modelNumberFindFormGridClickOK(row) {
        angular.element("#modelNumberQuery").modal("hide");
        this.assigneeFindForm.endUsePartNum = row.modelNumber;
        angular.element('#approvalGroupQueryTab').trigger('click');
    }

    modelNumberFindFormGrindClickCancel() {
        angular.element('#approvalGroupQueryTab').trigger('click');
    }

    emptySupplier() {
        return this.isNullOrEmpty(supplier);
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
        this.dataService.getDefaultContactsWithNames(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessReassignForm').modal('show');
                // this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.contactList = data.data.contactList ? data.data.contactList : [];
                if (this.contactList.length == 0) {
                    this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                    angular.element('#warningMessReassignForm').modal('show');
                    this.findAssigneeModalClickCancel();
                    // this.messageDialogBoxService.show(this.vari[0].NO_CONTACT_FOR_REASSIGN, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    //     this.findAssigneeModalClickCancel();
                    // });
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
        if (this.isNullOrEmpty(this.assigneeFindForm.primaryOrSecondary)) {
            this.getContactDetails();
        }
    }
}

export function openReassignModal(parentType, pageScope, fromModule, showCCLoginFld, supplierRestObj) {
    parentScope = pageScope;
    fromModuleScreen = fromModule;
    isApproval = false;
    includeInternalContact = false;
    showNoInternalContactsHint = false;
    funcModule = fromModule;
    thisScope.clearFields();
    thisScope.findAssignee(false);
    thisScope.searchBy = "person";
    thisScope.personAndApprovalOnlyFindForm = false;
    if (pageScope.userData.restrictSupplier) {
        thisScope.searchBy = "supplier";
        thisScope.personAndApprovalOnlyFindForm =   true;
        defaultContacts = pageScope.domain.defaultContacts;
        if (defaultContacts && defaultContacts.length > 0) {
            selectContact = defaultContacts[0].id;
        } else {
            showNoInternalContactsHint = true;
        }
    }
    supplier = "";
    siteCode = "";
    includeInternalContact = false;
    if (supplierRestObj) {
        supplier = supplierRestObj.supplier;
        siteCode = supplierRestObj.siteCode;
        includeInternalContact = supplierRestObj.includeInternalContact;
    }

    thisScope.assigneeFindForm.supplier = supplier ? supplier : '';
    thisScope.assigneeFindForm.siteCode = siteCode ? siteCode : '';
    thisScope.assigneeFindForm.approvalsSupplierNumber = pageScope.userData.restrictSupplier ? thisScope.assigneeFindForm.supplier : '';
    thisScope.assigneeFindForm.approvalsSiteCode = pageScope.userData.restrictSupplier ? thisScope.assigneeFindForm.siteCode : '';
    thisScope.contactList = [];
    thisScope.parentType = parentType ? angular.copy(parentType) : {};
    thisScope.showCCLoginFld = false;
    if (pageScope.userData.restrictSupplier && thisScope.emptySupplier()) {
        thisScope.searchBy = "apprGroup";
    }
    let modules = [ 'NC', 'CA', 'APQ', 'RSK', 'FME', 'CH', 'CM' ];
    if (modules.includes(fromModuleScreen)) {
        thisScope.showCCLoginFld = showCCLoginFld ? true : false;
    }
    thisScope.timeout(() => {
        thisScope.showReassignCommentRequired = false;
    }, 0);
    $("#reassignCmntTextArea").css("border-color", "");
    switch (fromModuleScreen) {
        case "NC":
            if (pageScope.ncType.reasCmntPrmpt != 'T') {
                $('#commentSection').hide();
            } else {
                $('#commentSection').show();
            }
            break;
        case "NC_TYPE_FIELD":
            $('#commentSection').hide();
            break;
        case "CA":
            if (pageScope.caType.reasCmntPrmpt != 'T') {
                $('#commentSection').hide();
            } else {
                $('#commentSection').show();
            }
            break;
        case "CH":
            if (pageScope.chType.reasCmntPrmpt != 'T') {
                $('#commentSection').hide();
            } else {
                $('#commentSection').show();
            }
            break;
        case "APQ":
            if (thisScope.parentType.reasCmntPrmpt == 'T') {
                $('#commentSection').show();
            } else {
                $('#commentSection').hide();
            }
            break;
        case "RSK":
            if (thisScope.parentType.reasCmntPrmpt == 'T') {
                $('#commentSection').show();
            } else {
                $('#commentSection').hide();
            }
            break;
        case "FME":
            if (thisScope.parentType.reasCmntPrmpt == 'T') {
                $('#commentSection').show();
            } else {
                $('#commentSection').hide();
            }
            break;
        case "CM":
            if (thisScope.parentType.reasCmntPrmpt == 'T') {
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
}

export function openPersonApprovalGroupModal(pageScope, fromModule, approvalOnly, selectionModeMultiple, supplierRestObj) {
    parentScope = pageScope;
    fromModuleScreen = fromModule;
    includeInternalContact = false;
    isApproval = true;
    switch (fromModule) {
        case "NC_APPROVALS":
        case "NC_APPROVALS_NO_DEFAULT":
            funcModule = "NC";
            break;
        case "CH_APPROVALS":
            funcModule = "CH";
            break;
        case "CA_APPROVALS":
        case "CA_APPROVALS_NO_DEFAULT":
            funcModule = "CA";
            break;
        default:
            funcModule = fromModule;
            break;
    }
    if (fromModule.startsWith("QB-")) {
        funcModule = fromModule.substring(3, fromModule.length);
    }
    thisScope.searchBy = "person";
    thisScope.forceCloseOperationWhenNoData = false;
    thisScope.personAndApprovalOnlyFindForm =  parentScope.userData.restrictSupplier ? true : false;
    thisScope.hideSearchOn = false;
    viewApprovalGroupOnly = approvalOnly;
    supplier = "";
    siteCode = "";
    includeInternalContact = false;
    if (supplierRestObj) {
        supplier = supplierRestObj.supplier;
        siteCode = supplierRestObj.siteCode;
        includeInternalContact = supplierRestObj.includeInternalContact;
        thisScope.forceCloseOperationWhenNoData = supplierRestObj.forceCloseOperationWhenNoData;
    }
    thisScope.assigneeFindForm.supplier = supplier ? supplier : '';
    thisScope.assigneeFindForm.siteCode = siteCode ? siteCode : '';
    thisScope.assigneeFindForm.approvalsSupplierNumber = pageScope.userData.restrictSupplier ? thisScope.assigneeFindForm.supplier : '';
    thisScope.assigneeFindForm.approvalsSiteCode = pageScope.userData.restrictSupplier ? thisScope.assigneeFindForm.siteCode : '';
    thisScope.contactList = [];
    if (pageScope.userData.restrictSupplier ) {
        thisScope.searchBy = "supplier";
        if (thisScope.emptySupplier()) {
            thisScope.searchBy = "apprGroup";
        }
    }
    if (approvalOnly) {
        timeout(()=>{
            thisScope.searchBy = "apprGroup";
            thisScope.hideSearchOn = true;
        }, 0);
    }
    if (selectionModeMultiple) {
        if (selectionModeMultiple == true) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    $log.info("openPersonApprovalGroupModal: ", fromModule, approvalOnly, multiSelect);
    angular.element('#findAssigneeModel').modal('show');
    angular.element('#approvalGroupQueryTab').trigger('click');
}

export default ReassigneeFindFormController;
