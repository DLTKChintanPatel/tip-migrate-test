// LINT_TAG 540795D4A23185D382FD780EA330788B70D10E4E597448A24953F1FE42CDDAFB

'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { openReassignModal } from '../reassigneeFindForm/reassigneeFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { getDefaultHtmlEditorConfig } from '../../components.controller';
var parentScope = {};
var currentScope = {};

class MassReassCommForNcCaController {
    constructor($stateParams, $state, $q, $scope, dataService, $compile, messageDialogBoxService) {
        this.name = 'massReassCommForNcCa';
        this.dataService = dataService;
        this.documentsListContainer = 'documentsListContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.documentsListData = [];
        this.scope = $scope;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        currentScope = this;
        // this.initialize();
        let ids = [
            '#massReassCommModal',
            '#approvalLoginIds',
            '#warningMessMassReassCommCaNc'
        ];
        for (let id of ids) {
            $(id).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $(id).find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $(id).on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $(id).on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
        }
    }

    initialize() {
        this.documentsListGridConfig = this.getDocumentsListGridConfig();
        this.massCommentHeader = this.moduelType === "NC" ? this.vari[0].NC_MASS_COMMENT_REASSIGN : this.vari[0].CA_MASS_COMMENT_REASSIGN;
        this.moduleDescLable = this.moduelType === "NC" ? this.vari[0].NC_DESC : this.vari[0].CA_DESC;
        this.defaultAllAssignedToLbl = this.vari[0].DEFAULT_ALL_ASSIGNED_TO;
        this.clearCommentLbl = this.vari[0].CLEAR_COMMENT;
        this.actionHistText = "";
        this.descText = "";
        this.defaultAssignedTo = "";
        this.tagType = "I";
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    assignDeafultValueToRecords() {
        if (this.defaultAssignedTo) {
            let self = this;
            this.documentsListData.forEach(function(elem) {
                if (self.moduelType == "NC") {
                    elem.ncWhoResp = self.defaultAssignedTo;
                } else {
                    elem.caWhoResp = self.defaultAssignedTo;
                }
            });
        }
    }

    getDocumentsListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDocumentsListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig['height'] = 275;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.documentsListContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onCellClick = (e) => {
            // e.component.columnOption("ncWhoResp", "allowEditing", false);
            let recIndex = self.documentsListData.indexOf(e.data);
            e.component.selectRowsByIndexes(recIndex);
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'ncWhoResp' || col.dataField === 'caWhoResp') {
                    if (col.dataField === 'ncWhoResp') {
                        col.cellTemplate = (container, options) => {
                            if (options.data.ncWhoResp) {
                                container.append(`${options.data.ncWhoResp} `);
                            } else {
                                container.append(`${""} `);
                            }
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupFF(${options.rowIndex})"></i>`)(self.scope));
                        };
                    } else {
                        col.cellTemplate = (container, options) => {
                            if (options.data.caWhoResp) {
                                container.append(`${options.data.caWhoResp} `);
                            } else {
                                container.append(`${""} `);
                            }
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPersonApprovalGroupFF(${options.rowIndex})"></i>`)(self.scope));
                        };
                    }
                }
            });
        };
        // gridConfig.onEditorPreparing = (e) => {
        //     $log.info('onEditorPreparing', e);
        //     if (e.dataField == "ncWhoResp" || e.dataField == "caWhoResp") {
        //         e.editorOptions.onValueChanged = function (args) {
        //             $log.info('onValueChanged', args);
        //             if (e.dataField == "ncWhoResp" ) {
        //                 e.row.data.ncWhoResp = args.value;
        //             } else if (e.dataField == "caWhoResp" ) {
        //                 e.row.data.caWhoResp = args.value;
        //             }
        //         };
        //     }
        // };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            let d = $.Deferred();
            e.cancel = d.promise();
            if ( ( this.moduelType == "NC" && ( e.oldData.ncWhoResp != e.newData.ncWhoResp ) && e.newData.ncWhoResp ) ||
                ( this.moduelType == "CA" && ( e.oldData.caWhoResp != e.newData.caWhoResp ) && e.newData.caWhoResp )) {
                let params = {
                    "loginId":      this.moduelType == "NC" ? e.newData.ncWhoResp : e.newData.caWhoResp,
                    "businessUnit": this.userData.businessUnit
                };
                this.dataService.validateAssignToData( params ).then( data =>{
                    if ( data.data.message ) {
                        if ( data.data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                            angular.element( '#warningMessMassReassCommCaNc' ).modal( 'show' );
                        } else if ( data.data.message.includes( "INVALID_APPR_GROUP" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.vari[0].ENTER_VALID_APPROVAL_GROUP;
                            angular.element( '#warningMessMassReassCommCaNc' ).modal( 'show' );
                        }
                        d.reject();
                    } else {
                        if (this.moduelType == "NC") {
                            e.key.ncWhoResp = e.newData.ncWhoResp;
                        } else if (this.moduelType == "CA") {
                            e.key.caWhoResp = e.newData.caWhoResp;
                        }
                        d.resolve();
                    }
                } );
            } else {
                d.resolve();
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            // this.manufacturerRowData = e.data;
        };
        return gridConfig;
    }

    getDocumentsListGridColumns(lang) {
        let isFromNC = this.moduelType == "NC" ? true : false;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    isFromNC ? 'ncNumber' : 'caNumber',
                "caption":      isFromNC ? lang.NC_NUMBER : lang.CA_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    isFromNC ? 'ncWhoResp' : 'caWhoResp',
                "caption":      lang.ASSIGNED_TO,
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    isFromNC ? 'ncStatus' : 'caStatus',
                "caption":      lang.STATUS,
                "allowEditing": false
            }
        ];

        return columns;
    }

    defaultAssignToFfOpen() {
        this.isFromDefault = true;
        this.openPersonApprovalGroupFF();
    }

    //Find Form Start
    openPersonApprovalGroupFF(index) {
        if (!this.isFromDefault) {
            let datagrid = getGridInstance(this.documentsListContainer);
            this.gridKey = datagrid.getKeyByRowIndex(index);
        }
        angular.element("#reassignModel").modal("show");
        openReassignModal({}, this, "MASS_CA_NC_COMM" );
    }

    cancelReassignModal() {
        this.isFromDefault = false;
    }

    setAssignToValue(assignedToValue) {
        if (!this.isFromDefault) {
            if (this.moduelType == "NC") {
                this.gridKey.ncWhoResp = assignedToValue;
            } else {
                this.gridKey.caWhoResp = assignedToValue;
            }
        } else {
            this.defaultAssignedTo = assignedToValue;
            this.doNotValidate = true;
        }
        this.isFromDefault = false;
    }

    performMassUpdate() {
        let params = {
            "moduleDescText":     this.descText,
            "actionHistText":     this.actionHistText,
            "recordsToBeUpdated": this.documentsListData,
            "moduelType":         this.moduelType,
            "tagType":            this.tagType,
            "businessUnit":       this.userData.businessUnit
        };

        this.dataService.perfromNcMassReassCommUpdate(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#massReassCommUpdateWarning").modal("show");
            } else {
                if (data.data.isSuccessful) {
                    angular.element("#massReassCommModal").modal("hide");
                    this.warningMessage = this.vari[0].MASS_UPDATE_SUCCESSFULLY_COMPLETED_PLEASE_PERFORM_QUERY_AGAIN_TO_SEE_UPDATED_RECORDS;
                    angular.element("#warningMessMassReassCommCaNc").modal("show");
                }
            }
        });
    }

    cancelMassReassComm() {
        parentScope.cancelMassReassComm();
    }

    clearComments() {
        this.descText = "";
        this.actionHistText = "";
    }

    defaultReassChanged() {
        this.doNotValidate = false;
    }

    defaultAssignBtnClick() {
        this.validateAssigneeWhenChanged();
    }

    validateAssigneeWhenChanged() {
        if (!this.doNotValidate && this.defaultAssignedTo) {
            let params = {
                "loginId": this.defaultAssignedTo,
            };
            //check for mixed case, which is instant fail without the need for a server call.
            let msg = this.isSingleCaseValid(this.defaultAssignedTo);
            if (msg) {
                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return this.dataService.validateAssignToData(params, true).then(data => {
                    if (data.data.message) {
                        this.warningMessage = this.vari[0][data.data.message] || data.data.message;
                        angular.element("#warningMessMassReassCommCaNc").modal("show");
                    } else {
                        $("#newAssigneeId").css("border-color", "");
                        this.appGroup = data.data.appGroup;
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppLoginIds();
                        } else {
                            this.assignDeafultValueToRecords();
                        }
                    }
                });
            }
        } else {
            this.assignDeafultValueToRecords();
        }
    }

    getAppLoginIds() {
        let params = {
            "approvalGroup": this.appGroup.approvalGroup,
            "businessUnit":  this.userData.businessUnit,
            // "module":        this.getModuleForScreenName(funcModule),
            // "approval":      isApproval
        };
        this.dataService.getApprGroupsIds(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] || data.data.message;
                angular.element("#warningMessMassReassCommCaNc").modal("show");
            } else {
                if (data.data.approvalGroupRelOverview && data.data.approvalGroupRelOverview.length > 0) {
                    this.approvalLoginIdsListGridContainer = 'approvalLoginIdsListGridContainer';
                    this.approvalLoginIdsListGridConfig = this.getApprovalLoginIdsListGridConfig();
                    this.approvalLoginIdsListGridData = data.data.approvalGroupRelOverview;
                    angular.element('#approvalLoginIds').modal('show');
                } else {
                    this.warningMessage = this.vari[0]["INVALID_APPROVAL_SETUP"] || "INVALID_APPROVAL_SETUP";
                    angular.element("#warningMessMassReassCommCaNc").modal("show");
                }
            }
        });
    }

    getApprovalLoginIdsListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = [];
        gridConfig.columns = this.getApprovalLoginIdsListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            getGridInstance(this.approvalLoginIdsListGridContainer).option('selection.mode', 'single');
            var dataGrid = getGridInstance(this.approvalLoginIdsListGridContainer);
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

    getApprovalLoginIdsListGridColumns(lang) {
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

    approvalLoginIdsOkClick() {
        var dataGrid = getGridInstance(this.approvalLoginIdsListGridContainer);
        let assigneeRowData = dataGrid.getSelectedRowsData()[0];
        if (assigneeRowData) {
            this.defaultAssignedTo = assigneeRowData.loginid;
            this.assignDeafultValueToRecords();
            this.doNotValidate = true;
            angular.element("#approvalLoginIds").modal("hide");
        }
    }

    isSingleCaseValid(value) {
        if (value == value.toUpperCase()) {
            return null;
        } else if (value == value.toLowerCase()) {
            return null;
        } else {
            return this.vari[0].INVALID_MIXED;
        }
    }

    getEditorConfigForDesc() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.descText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForHist() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.actionHistText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export function openMassReassCommForNcCa(pageScope, moduleType, selectedRecs) {
    angular.element('#massReassCommModal').modal('show');
    parentScope = pageScope;
    currentScope.moduelType = moduleType;
    currentScope.documentsListData = selectedRecs || [];
    currentScope.initialize();
}

export default MassReassCommForNcCaController;