// LINT_TAG 945D7D022B194D1320D3AA047D11419C48194481EEE215BF6AD56B626C951AE4
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './../../approvalGroup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from './../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { showInfoDrilldown } from '../../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class ChLoginIdRelationController extends ApprovalGroupController {
    constructor(chLoginIdRelationService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        // super(chLoginIdRelationService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice);
        super('chLoginIdRelation', dataService, approvalgroupdomain, chLoginIdRelationService, $state, $stateParams, $q, $scope, $timeout, $location);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = approvalgroupdomain;
        this.chLoginIdRelationService = chLoginIdRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.appliesToModule = "CH";
        this.chLoginIdRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.currentSelectedRecord) {
            this.loadChLoginIdRelationGridData();
        }
        this.getLoginIdInfoList();
        // this.getNcTypeList();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;
        this.newRec = 0;
        this.selectedRelationIndex = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('RECORD_CHANGED', function (event, arg) {
            if (self.domain.currentSelectedRecord) {
                self.loadChLoginIdRelationGridData();
            }
            self.relationDataEdited = false;
        });

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            console.log('save: ' + 'chLoginIdRelation');
            // if(self.domain.currentSelectedRecord.securityGroup) {
            //     self.saveSecurityGroup(self.domain.currentSelectedRecord);
            // } else {
            //     self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_SECURITY_GROUP);
            //     angular.element('#warningMess').modal('show');
            // }
        } );

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#chLoginIdRelationWarningModal').modal('show');
            }
        });
    }

    loadChLoginIdRelationGridData() {
        let params = {
            "businessUnit":  this.domain.currentSelectedRecord.businessUnit,
            "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
            "queryLbu":      this.domain.usingChildren
        };
        this.dataService.getApprovalLoginIdRelation(params)
            .then(data => {
                $log.info('chLoginIdRelationGridData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#chLoginIdRelationWarningModal').modal('show');
                } else {
                    if (data.data.relations) {
                        this.chLoginIdRelationGridData = this.getLoginIdRelationByModule(data.data.relations, this.appliesToModule);
                    } else {
                        this.chLoginIdRelationGridData = [];
                    }
                    this.gridDataCopyBeforeInserting = angular.copy(this.chLoginIdRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
            
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    initDefaultRow() {
        let params = {
            "approvalGroup":      this.domain.currentSelectedRecord.approvalGroup,
            "businessUnit":       this.userData.businessUnit,
            "loginid":            "",
            "firstName":          "",
            "lastName":           "",
            "appliesToModule":    this.appliesToModule,
            "useAsPrimary":       (this.chLoginIdRelationGridData && this.chLoginIdRelationGridData.length == 0) ? "T" : "F",
            "useAsEscalation":    (this.chLoginIdRelationGridData && this.chLoginIdRelationGridData.length == 0) ? "T" : "F",
            "appliesToApprovals": "F"
        };
        return params;
    }

    addRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = this.initDefaultRow();
        this.chLoginIdRelationGridData.push(params);
        this.selectedRelationIndex = this.chLoginIdRelationGridData.length - 1;
        this.selectedRelation = this.chLoginIdRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteRelationWarning() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoApprovalGroupRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "approvalGroup":   this.selectedRelation.approvalGroup,
            "businessUnit":    this.userData.businessUnit,
            "appliesToModule": this.appliesToModule,
            "loginid":         this.selectedRelation.loginid
        };
        this.dataService.removeApprovalLoginIdRelation(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#chLoginIdRelationWarningModal').modal('show');
            } else {
                this.chLoginIdRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.chLoginIdRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.chLoginIdRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.chLoginIdRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.gridDataCopyBeforeInserting = angular.copy(this.chLoginIdRelationGridData);
                // this.chLoginIdRelationGridData = data.data.relations;
                // getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    //Find Form Start
    openLoginIdFindForm(index) {
        if (this.domain.screenIsViewOnly) {
            return;
        }
        let datagrid = getGridInstance(this.gridListContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.chLoginIdRelationGridData);
        this.oldRecord = this.gridKey;
        this.multiSelectFindForm = false;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    openLoginIdFindFormToInsertMultiple() {
        // angular.element('#locationQuery').modal('show');
        this.multiSelectFindForm = true;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, true);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if ( this.multiSelectFindForm ) {
            //For multiple
            if ( data && data.length > 0) {
                let newRows = [];
                for (let i = 0; i < data.length; i++) {
                    let params = this.initDefaultRow();
                    params.loginid = data[i].loginId;
                    params.firstName = data[i].firstName;
                    params.lastName = data[i].lastName;
                    newRows.push(params);
                }
                this.relationNewRecord = true;
                this.saveAmLoginIdRel(newRows);
            }
        } else {
            //For Single
            if ( data && data[0] ) {
                this.gridKey.loginid = data[0].loginId;
                this.gridKey.firstName = data[0].firstName;
                this.gridKey.lastName = data[0].lastName;
                this.gridKey.businessUnit = this.userData.businessUnit;
                this.relationDataEdited = true;
                this.relationNewRecord = true;
            }
        }
    }

    saveRelation() {
        let data = [];
        let param = angular.copy(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveAmLoginIdRel(data);
        }
    }

    rowCancelChanges() {
        this.loadChLoginIdRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    drilldownLoginId(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.loginid, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    viewInfoDrilldown ( value, caption, type ) {
        //caption is the title for said drilldown
        if ( !this.isNullOrEmpty( value ) && type != null ) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown( this, caption, params );
        }
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.chLoginIdRelationService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        var onContentReadySuper = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            onContentReadySuper(e);
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.chLoginIdRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.chLoginIdRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.chLoginIdRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            getGridInstance( this.gridListContainer ).repaint();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit || this.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
                e.component.columnOption("useAsEscalation", "allowEditing", false);
                e.component.columnOption("useAsPrimary", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
                e.component.columnOption("useAsEscalation", "allowEditing", true);
                e.component.columnOption("useAsPrimary", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.chLoginIdRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.chLoginIdRelationGridData.indexOf(e.data);
            if (!this.domain.screenIsViewOnly) {
                if (index != self.selectedRelationIndex) {
                    if (e.column.dataField == 'useAsPrimary' || e.column.dataField == 'useAsEscalation' || e.column.dataField == 'appliesToApprovals' ) {
                        e.cancel = true;
                    }
                    if (self.relationDataEdited == true) {
                        e.cancel = true;
                    }
                } else if (index == self.selectedRelationIndex) {
                    self.oldRecord.gapprGroupsToLoginRelPk = e.data.gapprGroupsToLoginRelPk;
                }
            } else {
                e.cancel = true;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.chLoginIdRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'loginid') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginid) {
                            container.append(`${options.data.loginid} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownLoginId(${options.rowIndex})"></i><i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div class="col-sm-8">')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.loginid,
                                "inputAttr": {
                                    'style': "text-transform: lowercase"
                                },
                                "onValueChanged": (e) => {
                                    let loginId = e.value ? e.value.toLowerCase() : '';
                                    options.setValue(loginId);
                                    let loginInfo = self.loginIdLookUp.find(item => {
                                        if (item.loginId === loginId) {
                                            return item;
                                        }
                                    });
                                    if (loginInfo) {
                                        options.data.firstName = loginInfo.firstName;
                                        options.data.lastName = loginInfo.lastName;
                                    } else {
                                        options.data.firstName = '';
                                        options.data.lastName = '';
                                    }
                                    self.dataModified(true, true);
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<div class="col-sm-4"><i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                            template += `</i></div>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // self.selectedRelationIndex = e.row.rowIndex;
            // self.selectedRow = self.chLoginIdRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            // if ( e.dataField == "loginid" ) {
            //     e.editorElement.addClass( "lowercase" );
            //     e.editorOptions.onValueChanged = function ( args ) {
            //         $log.info( 'onValueChanged', args );
            //         if ( args.value ) {
            //             e.row.data.loginid = args.value.toLowerCase();
            //         }
            //         self.dataModified(true, true);
            //     };
            // }
            if ( e.parentType === "dataRow" && e.dataField == "useAsPrimary" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.useAsPrimary = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.parentType === "dataRow" && e.dataField == "useAsEscalation" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.useAsEscalation = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.parentType === "dataRow" && e.dataField == "appliesToApprovals" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.appliesToApprovals = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
        };

        return gridConfig;
    }

    dataModified(edited, newRecord) {
        this.relationDataEdited = edited;
        this.relationNewRecord = newRecord;
    }

    saveAmLoginIdRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params = {
            "relations":       [],
            "approvalGroup":   null,
            "businessUnit":    this.userData.businessUnit,
            "appliesToModule": this.appliesToModule
        };
        for (var i = 0; i < data.length; i++) {
            if (data[i].loginid) {
                var exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].loginid && (this.gridDataCopyBeforeInserting[j].loginid == data[i].loginid) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let amLoginIdRel = angular.copy(data[i]);
                    params.relations.push(amLoginIdRel);
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_REL_EXIST;
                    angular.element('#chLoginIdRelationWarningModal').modal('show');
                    if (data[i].gapprGroupsToLoginRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                    break;
                }
                params.approvalGroup = this.domain.currentSelectedRecord.approvalGroup;
            } else {
                this.warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
                angular.element('#chLoginIdRelationWarningModal').modal('show');
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.updateApprovalLoginIdRelation(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_LOGIN_ID") {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
                        angular.element('#chLoginIdRelationWarningModal').modal('show');
                        if (this.oldRecord.gapprGroupsToLoginRelPk != 0) {
                            this.loadChLoginIdRelationGridData();
                        }
                    } else if (result.data.message == "LOGIN_ID_NOT_CONFIGURED") {
                        let warningMessage = this.vari[0].LOGIN_ID_NOT_CONFIGURED;
                        this.warningMessage = warningMessage.replace( "%1%", this.appliesToModule );
                        for (let k = 0; k < result.data.invalidLoginIds.length; k++) {
                            this.warningMessage = this.warningMessage.concat( "\n" + result.data.invalidLoginIds[k] );
                        }
                        angular.element('#chLoginIdRelationWarningModal').modal('show');
                        if (this.oldRecord.gapprGroupsToLoginRelPk != 0) {
                            this.loadChLoginIdRelationGridData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#chLoginIdRelationWarningModal').modal('show');
                    }
                } else {
                    if (this.multiSelectFindForm) {
                        this.multiSelectFindForm = false;
                    }
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.chLoginIdRelationGridData = this.getLoginIdRelationByModule(result.data.relations, this.appliesToModule);
                    this.gridDataCopyBeforeInserting = angular.copy(this.chLoginIdRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    isDeleteButtonDisabled() {
        var datagrid = getGridInstance(this.gridListContainer);
        var keys = datagrid ? datagrid.getSelectedRowKeys() : [];
        return this.objectIsEmpty(this.domain.currentSelectedRecord) ||
            this.relationDataEdited == true  ||
            this.domain.screenIsViewOnly ||
            this.disableDeleteButton ||
            !this.chLoginIdRelationGridData ||
            this.chLoginIdRelationGridData.length == 0 ||
            keys.length == 0;
    }

    getLoginIdInfoList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getLoginIdList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#chLoginIdRelationWarningModal').modal('show');
            } else {
                this.loginIdLookUp = data.data.loginIdList;
            }
        });
    }
}

export default ChLoginIdRelationController;
