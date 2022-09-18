// LINT_TAG 771E28E86CDDDFE1C77FB4643746E4174E1B77C63A89F4C407658FEE00DF7A7E
'use strict';
import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class acSecurityGroupGtTypeRelController extends acSecurityGroupController {
    constructor(acSecurityGroupGtTypeRelService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('acSecurityGroupGtTypeRel', dataService, acsecuritygroupdomain, acSecurityGroupGtTypeRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupGtTypeRelService = acSecurityGroupGtTypeRelService;
        this.userData = this.dataService.getUser().getUserData();

        this.secGrpToGtTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToGtTypeRelationGridData();
        }
        this.gtypeList = [];
        let promise1 = this.getGtTypeList();
        let promise2 = this.getStockRoomList();
        Promise.all( [ promise1, promise2 ] ).then( () => {
            this.gridListConfig = this.getListGridConfigs();
            getGridInstance(this.gridListContainer).refresh();
        } );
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
                self.loadSecGrpToGtTypeRelationGridData();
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

    loadSecGrpToGtTypeRelationGridData() {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "securityGroup":     this.domain.currentSelectedRecord.securityGroup,
            "securityGroupList": [ this.domain.currentSelectedRecord.securityGroup ]
        };
        this.dataService.getSecGrpToGtTypeRelList(params)
            .then(data => {
                $log.info('secGrpToGtTypeRelationGridData: ', data);
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.securityGrpToGtTypeRelList) {
                        this.secGrpToGtTypeRelationGridData = data.data.securityGrpToGtTypeRelList;
                    } else {
                        this.secGrpToGtTypeRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToGtTypeRelationGridData.length > 0) ;
                    this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToGtTypeRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addSecurityGroupRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "acGtAccessPk":  0,
            "acGtsn":        null
        };
        this.secGrpToGtTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToGtTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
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
            "secGrpToGtTypeRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "securityGroupList":     [ this.domain.currentSelectedRecord.securityGroup ],
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToGtTypeRelList.push(this.selectedRelation);
        this.dataService.updateSecGrpToGtTypeRel(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToGtTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToGtTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToGtTypeRelationGridData = data.data.securityGrpToGtTypeRelList;
                this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToGtTypeRelationGridData);
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data = [];
        let param = angular.copy(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToGtTypeRel(data);
        }
    }

    rowCancelChanges() {
        // if (this.selectedRelation.acGtAccessPk == 0) {
        //     this.secGrpToGtTypeRelationGridData.splice(this.selectedRelationIndex, 1);
        //     if (this.secGrpToGtTypeRelationGridData.length > 0) {
        //         if (this.selectedRelationIndex == 0) {
        //             this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
        //         } else {
        //             this.selectedRelationIndex--;
        //             this.newRec = this.selectedRelationIndex;
        //             this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
        //         }
        //         let dataGrid = getGridInstance(this.gridListContainer);
        //         dataGrid.selectRows(this.selectedRelation, false);
        //     }
        // } else {
        //     this.selectedRelation = this.selectedRelationCopy;
        //     this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        // }
        this.loadSecGrpToGtTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupGtTypeRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.viewOnly,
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
                self.selectedRelation = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToGtTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("gtype", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("gtype", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToGtTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.secGrpToGtTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.acGtAccessPk = e.data.acGtAccessPk;
                self.oldRecord.acGtsn = e.data.acGtsn;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToGtTypeRelationGridData);
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }
            self.selectedRelationIndex = e.row.rowIndex;
            self.selectedRow = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            if ( e.dataField == "gtype" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.gtype = args.value;
                    self.dataModified(true, true);
                    // self.updateDesc(e.row.data);
                };
            }
            if ( e.dataField == "stockRoom" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.stockRoom = args.value;
                    self.dataModified(true, true);
                    // self.updateDesc(e.row.data);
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
                if (col.dataField === 'gtype') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.gtypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'gtype',
                        "displayExpr": 'gtype'
                    };
                }
                if (col.dataField === 'stockRoom') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.stockRoomList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'stockRoom',
                        "displayExpr": 'stockRoom'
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

    // updateDesc(row){
    //     for(var i = 0; i < this.gtypeList.length ; i++){
    //         if(row.gtype == this.gtypeList[i].typeCode){
    //             row.gtypeDesc = this.gtypeList[i].typeDesc;
    //             break;
    //         }else{
    //             row.gtypeDesc = "";
    //         }
    //     }
    // }

    saveSecGrpToGtTypeRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params = {
            "secGrpToGtTypeRelList": [],
            "securityGroup":         null,
            "businessUnit":          this.userData.businessUnit,
            "securityGroupList":     [ this.domain.currentSelectedRecord.securityGroup ]
        };
        for (var i = 0; i < data.length; i++) {
            if (data[i].gtype && data[i].stockRoom) {
                var exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].gtype && (this.gridDataCopyBeforeInserting[j].gtype == data[i].gtype) && this.gridDataCopyBeforeInserting[j].stockRoom && (this.gridDataCopyBeforeInserting[j].stockRoom == data[i].stockRoom) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let secGrpToGtTypeRel = angular.copy(data[i]);
                    secGrpToGtTypeRel.acGtAccessPk = this.oldRecord.acGtAccessPk ? this.oldRecord.acGtAccessPk : 0;
                    secGrpToGtTypeRel.acGtsn = this.oldRecord.acGtsn ? this.oldRecord.acGtsn : null;
                    secGrpToGtTypeRel.whoModified = this.userData.loginId;
                    secGrpToGtTypeRel.dateModified = this.getCurrentDate();
                    params.secGrpToGtTypeRelList.push(secGrpToGtTypeRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_TOOL_TYPE_STOCK_ROOM_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].acGtAccessPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage;
                if (this.isNullOrEmptyString(data[i].gtype)) {
                    warningMessage = this.vari[0].WARN_ENTER_VALID_GT_TYPE;
                } else {
                    warningMessage = this.vari[0].WARN_ENTER_VALID_STOCK_ROOM;
                }
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.updateSecGrpToGtTypeRel(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "WARN_ENTER_VALID_GT_TYPE" || result.data.message == "WARN_ENTER_VALID_STOCK_ROOM") {
                        let warningMessage = this.vari[0][result.data.message];
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.acGtAccessPk != 0) {
                            this.loadSecGrpToGtTypeRelationGridData();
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
                    this.secGrpToGtTypeRelationGridData = result.data.securityGrpToGtTypeRelList;
                    this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToGtTypeRelationGridData);
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    getGtTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getGTTypeList(params)
            .then( result => {
                $log.info( 'Received: ', result );
                if ( result.data.message ) {
                    let warningMessage = result.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gtypeList = result.data.gtTypeList;
                }
            } );
    }

    getStockRoomList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.listStockRoom(params)
            .then( result => {
                $log.info( 'Received: ', result );
                if ( result.data.message ) {
                    let warningMessage = result.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.stockRoomList = result.data.gtStockRoomList;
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

export default acSecurityGroupGtTypeRelController;
