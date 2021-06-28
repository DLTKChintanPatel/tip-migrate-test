// LINT_TAG CF15A071363F6312672F7FE9F47877748877ADBF94ACFCFB8509CD3785D6CBF1
'use strict';
import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class acSecurityGroupNcTypeRelController extends acSecurityGroupController {
    constructor(acSecurityGroupNcTypeRelService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('acSecurityGroupNcTypeRel', dataService, acsecuritygroupdomain, acSecurityGroupNcTypeRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupNcTypeRelService = acSecurityGroupNcTypeRelService;
        this.userData = this.dataService.getUser().getUserData();

        this.secGrpToNcTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';

        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToNcTypeRelationGridData();
        }
        this.ncTypeList = [];
        this.getNcTypeList().then(data =>{
            this.gridListConfig = this.getListGridConfigs();
        });
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

        var self = this;
        $scope.$on('RECORD_CHANGED', function (event, arg) {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToNcTypeRelationGridData();
            }
            self.relationDataEdited = false;
        });

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.domain.currentSelectedRecord.securityGroup) {
                self.saveSecurityGroup(self.domain.currentSelectedRecord);
            } else {
                let warningMessage = self.vari[0].ENTER_SECURITY_GROUP;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } );

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    loadSecGrpToNcTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.dataService.getSecGrpToNcTypeRelList(params)
            .then(data => {
                $log.info('secGrpToNcTypeRelationGridData: ', data);
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.securityGrpToNcTypeRelList) {
                        this.secGrpToNcTypeRelationGridData = data.data.securityGrpToNcTypeRelList;
                    } else {
                        this.secGrpToNcTypeRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToNcTypeRelationGridData.length > 0) ;
                    this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToNcTypeRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addSecurityGroupRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup":  this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":   this.userData.businessUnit,
            "denyCreate":     "T",
            "denyViewEdit":   "F",
            "allowCreate":    "F",
            "allowEdit":      "F",
            "allowView":      "F",
            "allowClose":     "F",
            "gsecToNcTypePk": 0
        };
        this.secGrpToNcTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToNcTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteSecurityGroupRelation() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.modelClickYes();
                }
            });
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "secGrpToNcTypeRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToNcTypeRelList.push(this.selectedRelation);
        this.dataService.updateSecGrpToNcTypeRel(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToNcTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToNcTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToNcTypeRelationGridData = data.data.securityGrpToNcTypeRelList;
                this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToNcTypeRelationGridData);
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data = [];
        let param = angular.copy(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToNcTypeRel(data);
        }
    }

    rowCancelChanges() {
        // if (this.selectedRelation.gsecToNcTypePk == 0) {
        //     this.secGrpToNcTypeRelationGridData.splice(this.selectedRelationIndex, 1);
        //     if (this.secGrpToNcTypeRelationGridData.length > 0) {
        //         if (this.selectedRelationIndex == 0) {
        //             this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
        //         } else {
        //             this.selectedRelationIndex--;
        //             this.newRec = this.selectedRelationIndex;
        //             this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
        //         }
        //         let dataGrid = getGridInstance(this.gridListContainer);
        //         dataGrid.selectRows(this.selectedRelation, false);
        //     }
        // } else {
        //     this.selectedRelation = this.selectedRelationCopy;
        //     this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        // }
        this.loadSecGrpToNcTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupNcTypeRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e, true );
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToNcTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToNcTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToNcTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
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
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("ncType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("ncType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToNcTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.secGrpToNcTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToNcTypePk = e.data.gsecToNcTypePk;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToNcTypeRelationGridData);
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if (!e.row) {
            //     return;
            // }
            // self.selectedRelationIndex = e.row.rowIndex;
            // self.selectedRow = self.secGrpToNcTypeRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            if ( e.dataField == "ncType" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.ncType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };
            }
            if ( e.parentType == 'dataRow' && e.dataField == "allowCreate" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.allowCreate = args.value == true ? 'T' : 'F';
                    self.selectedRelation.allowCreate = e.row.data.allowCreate;
                    if (self.selectedRelation.allowCreate == 'T') {
                        e.row.data.allowEdit = 'T';
                        self.selectedRelation.allowEdit = 'T';
                    }
                    self.dataModified(true, false);
                };
            }
            if ( e.parentType == 'dataRow' && e.dataField == "allowEdit" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.allowEdit = args.value == true ? 'T' : 'F';
                    self.selectedRelation.allowEdit = e.row.data.allowEdit;
                    if (self.selectedRelation.allowCreate == 'T') {
                        e.row.data.allowEdit = 'T';
                        self.selectedRelation.allowEdit = 'T';
                    }
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowView" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.allowView = args.value == true ? 'T' : 'F';
                    self.selectedRelation.allowView = e.row.data.allowView;
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowClose" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.allowClose = args.value == true ? 'T' : 'F';
                    self.selectedRelation.allowClose = e.row.data.allowClose;
                    self.dataModified(true, false);
                };
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'ncType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.ncTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'typeCode',
                        "displayExpr": 'typeCode'
                    };
                }
            } );
        };

        return gridConfig;
    }

    dataModified(edited, newRecord) {
        this.relationDataEdited = edited;
        this.relationNewRecord = newRecord;
    }

    updateDesc(row) {
        for (var i = 0; i < this.ncTypeList.length ; i++) {
            if (row.ncType == this.ncTypeList[i].typeCode) {
                row.ncTypeDesc = this.ncTypeList[i].typeDesc;
                break;
            } else {
                row.ncTypeDesc = "";
            }
        }
    }

    saveSecGrpToNcTypeRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params = {
            "secGrpToNcTypeRelList": [],
            "securityGroup":         null,
            "businessUnit":          this.userData.businessUnit
        };
        for (var i = 0; i < data.length; i++) {
            if (data[i].ncType) {
                var exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].ncType && (this.gridDataCopyBeforeInserting[j].ncType == data[i].ncType) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let secGrpToNcTypeRel = angular.copy(data[i]);
                    secGrpToNcTypeRel.gsecToNcTypePk = this.oldRecord.gsecToNcTypePk ? this.oldRecord.gsecToNcTypePk : 0;
                    secGrpToNcTypeRel.whoModified = this.userData.loginId;
                    secGrpToNcTypeRel.dateModified = this.getCurrentDate();
                    params.secGrpToNcTypeRelList.push(secGrpToNcTypeRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_NC_TYPE_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToNcTypePk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_NC_TYPE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.updateSecGrpToNcTypeRel(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_NC_TYPE") {
                        let warningMessage = this.vari[0].ENTER_VALID_NC_TYPE;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToNcTypePk != 0) {
                            this.loadSecGrpToNcTypeRelationGridData();
                        }
                    } else {
                        let warningMessage = result.data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.multiSelectFindForm) {
                        this.multiSelectFindForm = false;
                    }
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.disableDeleteButton = false;
                    this.secGrpToNcTypeRelationGridData = result.data.securityGrpToNcTypeRelList;
                    this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToNcTypeRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    getNcTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getNcTypeListForCodeMaintenance(params)
            .then( result => {
                $log.info( 'Received: ', result );
                if ( result.data.message ) {
                    let warningMessage = result.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncTypeList = result.data.ncTypeList;
                }
            } );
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
}

export default acSecurityGroupNcTypeRelController;