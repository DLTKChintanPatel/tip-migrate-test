// LINT_TAG D53BDF3CD9A62F3F6C5F1E5A2CA617B1DC644728A7AE704A2FA4B6B6383031C2
// LINT_TAG 2CD2F44BF83DC5F2FE0659B9995486E00C30F33FF2F331F8D249EB348DFE73DA
'use strict';
import $log from 'hlog';
import DMCategoryController from './../dmCategory.controller';
import GridController from '../../../grid/grid.controller';
 import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class DMCategoryFormViewController extends DMCategoryController {
    constructor(dmCategoryFormViewService, dataService, $state, dmcategorydomain, $stateParams, $q, $scope, $location,$compile, $timeout, dmcategoryservice) {
        super('dmCategoryFormView', dataService, dmcategorydomain, dmCategoryFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.dmCategoryFormViewService = dmCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmCategoryService = dmcategoryservice;
        this.domain = dmcategorydomain;
        super.activate();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.$compile = $compile;
        this.programToDMApprovalRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.currentSelectedRecordOfApproval = null;
        this.oldRecord = {};
        this.approvalGroupClickIndex = null;
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        
        if (this.domain.currentSelectedRecord) {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
            self.setUserAccess();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (this.segmentRecord.dmCategory === '' && this.segmentRecord.dmCategory === null){
            if (self.segmentRecord.dmCategory === '' && self.segmentRecord.dmCategory === null){
                let warningMessage = "Please Enter a DM Category Code before continuing.";
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.saveFormData();
                console.log('save: ' + 'dmCategoryFormView');
            }
        });
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.cancelChanges();
        } );
        $scope.$on( 'CREATE_RECORD', function ( event, arg ) {
            self.initNew();
        } );
        $scope.$on( 'DELETE_RECORD', function ( event, arg ) {
            // self.deleteCustomElement();
        } );

        if (this.redirectToState == 'new') {
            this.initNew();
        } else {
            this.loadData();
            this.setUserAccess();
        }
    }

    setUserAccess() {
        this.screenIsViewOnly = false;
        if(this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.screenIsViewOnly? true : false;
        } else {
            // empty record
            this.domain.deleteDisable = true;
            if (this.isNew) {
                this.screenIsViewOnly = false;
                this.domain.createNewDisable = true;
                
            } else {
                this.screenIsViewOnly = true;
                this.domain.createNewDisable = false;
            }
        }
        
        if (this.domain.viewOnly) {
            this.screenIsViewOnly = true;
        }
    }
    saveRecord(record) {
        let idx = this.domain.dmCategoryGridData.findIndex( function(elem) {
            return (elem.dmCategory == record.dmCategory && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params = angular.copy(record);
        params.isDeleted = false;
        params.appliesToDmViewer = params.appliesToDmViewer === true ? 'T':'F';
        return this.dataService.saveDmCategoryData(params).then( data => {
            $log.info("saveDmCategoryData:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (done) {
                    if (idx < 0) {
                        let newrec = angular.copy(record);
                        this.domain.dmCategoryGridData.push(newrec);
                        this.domain.currentSelectedRecord = newrec;
                        this.domain.currentRecordIndex = this.domain.dmCategoryGridData.length - 1;
                    } else {
                        this.domain.currentSelectedRecord = this.domain.dmCategoryGridData[idx];
                        angular.copy(record, this.domain.currentSelectedRecord);
                        this.domain.currentRecordIndex = idx;
                    }
                }
            }
        });
    }

    changeRecordTo(record) {
            self.segmentRecord = angular.copy(record);
    }

    loadData () {
        //debugger;
        $log.info("loadData");
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedRecord);
            if (this.domain.currentSelectedRecord.dmCatToAprovalsList.length > 0) {
                this.programToDMApprovalRelationGridData = this.domain.currentSelectedRecord.dmCatToAprovalsList;
            }
            this.segmentRecord.appliesToDmViewer = this.segmentRecord.appliesToDmViewer === 'T' ? true:false;
        } else {
            this.segmentRecord = {};
        }
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
    }

    initNew () {
        $log.info("initNew");
        this.segmentRecord = {};
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.rstatus = "A";
        this.segmentRecord.appliesToDmViewer = "F";
        this.segmentRecord.dmCatToApprovals = [];
        this.isNew = true;
        this.setUserAccess();
    }

    saveFormData() {
        if (!this.segmentRecord.dmCategory) {
        } else {
            this.saveRecord(this.segmentRecord).then( () => {
                this.loadData();
                this.setUserAccess();
            });
    
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
    }

    cancelChanges () {
        if (this.isNew) {
            this.isNew = false;
        }
        this.loadData();
        this.setUserAccess();
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( !this.domain.saveDataDisable ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openGridloginIdFindForm(index) {
        this.approvalGroupClickIndex = index;
        this.addApprovalGrp = true;
        openPersonApprovalGroupModal(this, "DM_APPROVALS");
    }

    approvalGroupClickOk(newWhoResp) {
        this.programToDMApprovalRelationGridData[this.approvalGroupClickIndex].approvalGroup = newWhoResp;
    }

    addLoginIdlRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            approvalGroup: null,
            businessUnit: this.userData.businessUnit,
            asmntOrder: "",
            approvals: "T",
            notification: "T",
            dmCategory: this.segmentRecord.dmCategory
        }
        this.programToDMApprovalRelationGridData.push(params);
        this.selectedRelationIndex = this.programToDMApprovalRelationGridData.length - 1;
        this.selectedRelation = this.programToDMApprovalRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteLoginIdRelation() {
        
        let params = {
            'dmCatToAprovalsPk': this.selectedRelation.dmCatToAprovalsPk
        };
        return this.dataService.deleteDMCatToApprovalRecord(params).then( data => {
            $log.info("deleteDMCatToApprovalRecord:", data);
            if (!data.data.success) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
            } else {
                this.programToDMApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
            }
        });
    }

    saveLoginIdRelation() {



        // let idx = this.domain.dmCategoryGridData.findIndex( function(elem) {
        //     return (elem.dmCategory == elem.dmCategory && elem.businessUnit == record.businessUnit);
        // });

        let params = angular.copy(this.segmentRecord);
        params.isDeleted = false;
        if (params.appliesToDmViewer === false) {
            params.appliesToDmViewer = 'F'
        } else if (params.appliesToDmViewer === true) {
            params.appliesToDmViewer = 'T'
        }
        if ( this.programToDMApprovalRelationGridData.length > 0) {
            params.dmCatToAprovalsList = [];
            params.dmCatToAprovalsList.push(this.programToDMApprovalRelationGridData);
            params.dmCatToAprovalsList = this.programToDMApprovalRelationGridData;
            return this.dataService.saveDmCategoryData(params).then( data => {
                $log.info("saveDmCategoryData:", data);
                if (data.data.message) {
                if (!data.data.success) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element("#agWarningModal").modal("show");
                } else {
                    done = data.data.success;
                    if (done) {
                        if (idx < 0) {
                            let newrec = angular.copy(record);
                            this.domain.saveDmCategoryDataGridData.push(newrec);
                            this.domain.currentSelectedRecord = newrec;
                            this.domain.currentRecordIndex = this.domain.saveDmCategoryDataGridData.length - 1;
                        } else {
                            this.domain.currentSelectedRecord = this.domain.saveDmCategoryDataGridData[idx];
                            angular.copy(record, this.domain.currentSelectedRecord);
                            this.domain.currentRecordIndex = idx;
                        }
                    } else {
                        // should never get here
                        this.warningMessage = this.vari[0].UPDATE_FAILED;
                        angular.element("#agWarningModal").modal("show");
                    }
                }
            });
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.programToDMApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.programToDMApprovalRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.programToDMApprovalRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.programToDMApprovalRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.programToDMApprovalRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    // openLoginIdFindForm() {

    // }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.dmCategoryFormViewService.getListGridColumns(this.vari[0], this.userData);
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
                self.selectedRelation = self.programToDMApprovalRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.programToDMApprovalRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.programToDMApprovalRelationGridData[self.selectedRelationIndex];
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
                e.component.columnOption("approvalGroup", "allowEditing", false);
                // e.component.columnOption("dmCatToAprovalsPk", "allowEditing", true);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("approvalGroup", "allowEditing", true);
                // e.component.columnOption("dmCatToAprovalsPk", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.programToDMApprovalRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.programToDMApprovalRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncProgramToLoginPk = e.data.ncProgramToLoginPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.programToDMApprovalRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'approvalGroup') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.approvalGroup) {
                            container.append(`${options.data.approvalGroup} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridloginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_LOGIN_ID
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "loginid") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.loginid = args.value;
                    self.relationDataEdited = true;
                };
            }
        };


        return gridConfig;
    }

    openGridloginIdFindForm(index) {
        // let datagrid = getGridInstance(this.gridListContainer);
        // this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        // this.gridDataCopyBeforeInserting = angular.copy(this.programToDMApprovalRelationGridData);
        // this.oldRecord = this.LocationGridkey;
        // this.multiSelectLoginIdFindForm = false;
         angular.element('#loginIdQuery').modal('show');
         openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        console.log(JSON.stringify(data));
    }
    
    }   



















  
}

export default DMCategoryFormViewController;
