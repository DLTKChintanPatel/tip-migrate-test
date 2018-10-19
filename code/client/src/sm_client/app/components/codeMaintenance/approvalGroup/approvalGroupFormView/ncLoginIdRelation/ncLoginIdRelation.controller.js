// LINT_TAG 8BA5E84EBEBD5E3BBCBDDE72521B41BD9A247A4841143092C5999A72FF6835DA
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './../../approvalGroup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../../grid/grid.controller';

class NcLoginIdRelationController extends ApprovalGroupController {
    constructor(ncLoginIdRelationService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        // super(ncLoginIdRelationService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice);
        super('ncLoginIdRelation', dataService, approvalgroupdomain, ncLoginIdRelationService, $state, $stateParams, $q, $scope, $timeout, $location);
        
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = approvalgroupdomain;
        this.ncLoginIdRelationService = ncLoginIdRelationService;
        this.userData = this.dataService.getUser().getUserData();

        this.ncLoginIdRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.currentSelectedRecord) {
            this.loadNcLoginIdRelationGridData();
        }
        // this.getNcTypeList();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }


        var self = this;
        $scope.$on('RECORD_CHANGED', function (event, arg) {
            if (self.domain.currentSelectedRecord) {
                self.loadNcLoginIdRelationGridData();
            }
            self.relationDataEdited = false;
        });
        
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            console.log('save: ' + 'ncLoginIdRelation');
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
                angular.element('#ncLoginIdRelationWarningModal').modal('show');
            }
        });

    }

    loadNcLoginIdRelationGridData() {
        let params = {
            businessUnit: this.userData.businessUnit,
            approvalGroup: this.domain.currentSelectedRecord.approvalGroup,
        }
        this.dataService.getApprovalLoginIdRelation(params)
            .then(data => {
                $log.info('ncLoginIdRelationGridData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#ncLoginIdRelationWarningModal').modal('show');
                }
                else {
                    if (data.data.relations) {
                        this.ncLoginIdRelationGridData = data.data.relations;
                    } else {
                        this.ncLoginIdRelationGridData = [];
                    }
                    this.gridDataCopyBeforeInserting = angular.copy(this.ncLoginIdRelationGridData)
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            approvalGroup: this.domain.currentSelectedRecord.approvalGroup,
            businessUnit: this.userData.businessUnit,
            denyCreate: "T",
            denyViewEdit: "F",
            allowCreate: "F",
            allowEdit: "F",
            allowView: "F",
            allowClose: "F",
            gapprGroupsToLoginRelPk: 0
        }
        this.ncLoginIdRelationGridData.push(params);
        this.selectedRelationIndex = this.ncLoginIdRelationGridData.length - 1;
        this.selectedRelation = this.ncLoginIdRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteRelation() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoApprovalGroupRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        // let params = {
        //     "relations": [],
        //     "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
        //     "businessUnit" : this.userData.businessUnit,
        //     "isDeleting" : true
        // };
        // params.relations.push(this.selectedRelation);
        // this.dataService.updateNcLoginIdRel(params).then(data => {
        //     if (data.data.message) {
        //         this.warningMessage = data.data.message;
        //         angular.element('#ncLoginIdRelationWarningModal').modal('show');
        //     } else {
        //         this.ncLoginIdRelationGridData.splice(this.selectedRelationIndex, 1);
        //         if (this.ncLoginIdRelationGridData.length > 0) {
        //             if (this.selectedRelationIndex == 0) {
        //                 this.selectedRelation = this.ncLoginIdRelationGridData[this.selectedRelationIndex];
        //             } else {
        //                 this.selectedRelationIndex--;
        //                 this.newRec = this.selectedRelationIndex;
        //                 this.selectedRelation = this.ncLoginIdRelationGridData[this.selectedRelationIndex];
        //             }
        //             let dataGrid = getGridInstance(this.gridListContainer);
        //             dataGrid.selectRows(this.selectedRelation, false);
        //         }
        //         this.ncLoginIdRelationGridData = data.data.relations;
        //         getGridInstance(this.gridListContainer).refresh();
        //     }
        // });
    }

    saveRelation() {
        let data = [];
        let param = angular.copy(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveNcLoginIdRel(data);
        }
    }

    rowCancelChanges() {
        if (this.selectedRelation.gapprGroupsToLoginRelPk == 0) {
            this.ncLoginIdRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.ncLoginIdRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.ncLoginIdRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.ncLoginIdRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.ncLoginIdRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.ncLoginIdRelationService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.ncLoginIdRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.ncLoginIdRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.ncLoginIdRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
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
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.ncLoginIdRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.ncLoginIdRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if(e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose'){
                    e.cancel = true;
                }
                if(self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if(index == self.selectedRelationIndex){
                self.oldRecord.gapprGroupsToLoginRelPk = e.data.gapprGroupsToLoginRelPk;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.ncLoginIdRelationGridData);
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            self.selectedRelationIndex = e.row.rowIndex;
            self.selectedRow = self.ncLoginIdRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            if ( e.dataField == "loginid" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.loginid = args.value;
                    self.dataModified(true, true);
                };
            }
            if ( e.dataField == "allowCreate" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.allowCreate = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowEdit" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.allowEdit = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowView" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.allowView = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowClose" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.allowClose = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
        };

        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
            // $.each( columns, function ( index, col ) {
            //     if(col.dataField === 'loginid'){
            //         col.lookup = {
            //             "dataSource": self.loginidList,
            //             "valueExpr": 'typeCode',
            //             "displayExpr": 'typeCode'
            //         };
            //     }
            // } );
        // };

        return gridConfig;
    }

    dataModified(edited, newRecord) {
        this.relationDataEdited = edited;
        this.relationNewRecord = newRecord;
    }

    saveNcLoginIdRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params = {
            "relations": [],
            "approvalGroup": null,
            "businessUnit": this.userData.businessUnit
        };
        for (var i = 0; i < data.length; i++) {
            if(data[i].loginid){
                var exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;
    
                    if (this.gridDataCopyBeforeInserting[j].loginid && (this.gridDataCopyBeforeInserting[j].loginid == data[i].loginid) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
    
                }
                if (!exists) {
                    let ncLoginIdRel = angular.copy(data[i]);
                    ncLoginIdRel.gapprGroupsToLoginRelPk = this.oldRecord.gapprGroupsToLoginRelPk ? this.oldRecord.gapprGroupsToLoginRelPk : 0;
                    ncLoginIdRel.whoModified = this.userData.loginId;
                    ncLoginIdRel.dateModified = this.getCurrentDate();
                    params.relations.push(ncLoginIdRel);
                    params.isDeleting = false;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_REL_EXIST
                    angular.element('#ncLoginIdRelationWarningModal').modal('show');
                    if (data[i].gapprGroupsToLoginRelPk == 0) {
                        this.setParamOnError();    
                    } else {
                        this.multiSelectFindForm = false;
                    }
    
                }
                params.approvalGroup = this.domain.currentSelectedRecord.approvalGroup;

            }else{
                this.warningMessage = this.vari[0].ENTER_VALID_NC_TYPE;
                angular.element('#ncLoginIdRelationWarningModal').modal('show');
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.updateNcLoginIdRel(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_NC_TYPE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_NC_TYPE;
                        angular.element('#ncLoginIdRelationWarningModal').modal('show');
                        if (this.oldRecord.gapprGroupsToLoginRelPk != 0) {
                            this.loadNcLoginIdRelationGridData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#ncLoginIdRelationWarningModal').modal('show');
                    }

                } else {
                    if (this.multiSelectFindForm) {
                        this.multiSelectFindForm = false;
                    }
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.ncLoginIdRelationGridData = result.data.relations;
                    this.gridDataCopyBeforeInserting = angular.copy(this.ncLoginIdRelationGridData)
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError(){
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }
}

export default NcLoginIdRelationController;
