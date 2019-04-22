// LINT_TAG ECA504F82775834CB3D16DFE82E22F7F130BA75C26173822569939DD3A6B2B57
'use strict';
import $log from 'hlog';
import PlanningApprovalTypeController from '../planningApprovalType.controller';
import GridController from '../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../grid/grid.controller';
import {openLoginIdFindForm} from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class PlanningApprovalTypeFormViewController extends PlanningApprovalTypeController
{
    constructor(planningApprovalTypeFormViewService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningApprovalTypeService, messageDialogBoxService, $compile){
        super("planningApprovalTypeFormView", planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.planningApprovalTypeFormViewService = planningApprovalTypeFormViewService;
        this.parentScope = $scope.$parent;
        this.timeout = $timeout;

        this.approvalGroupRelationGridContainer = this.enums.APPROVAL_GROUP_RELATION_GRID_CONTAINER;
        this.approvalGroupRelationGridGenericName = this.enums.APPROVAL_GROUP_RELATION_GRID_GENERIC_NAME;
        let self = this;
        self.originalApprovalGroupRelationGridData = [];
        self.selectedRelation = {};
        self.domain.relationDataEdited = false;
        this.approvalGroupRelationGridConfig = this.getGridConfig(this);

        $scope.$on('APPROVAL_TYPE_RECORD_CHANGES', function (event, arg) {
            self.loadGridData();
        });

        this.loadGridData();
    }

    loadGridData(){
        let notLoad = this.originalApprovalGroupRelationGridData && this.domain.currentSelectedApprovalTypeRecord
        && this.originalApprovalGroupRelationGridData.length > 0 && this.originalApprovalGroupRelationGridData[0].programCode == this.domain.currentSelectedApprovalTypeRecord.programCode;
        if(!notLoad) {
            let params = {
                programCode: this.domain.currentSelectedApprovalTypeRecord.programCode,
                businessUnit: this.userData.businessUnit
            };
            this.planningApprovalTypeFormViewService.getApprovalGroupRelationList(params).then(result => {
                if(result.message){
                    this.showWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else{
                    this.originalApprovalGroupRelationGridData = result.gdProgrmaToLoginList;
                }
                this.selectedRelation = {};
                let dataGrid = getGridInstance(this.approvalGroupRelationGridContainer);
                dataGrid.clearSelection();
                this.isCreatingNewRelation = false;
                this.domain.relationDataEdited = false;
            });
        }
    }

    getGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.planningApprovalTypeFormViewService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };

        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            if(self.originalApprovalGroupRelationGridData.length > 0){
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelation;
                if(keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))){
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelation = e.component.getSelectedRowsData()[0];
                } else{
                    e.component.selectRows(self.selectedRelation, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if(self.domain.relationDataEdited == false){
                if(e.data){
                    self.selectedRelation = e.data;
                }
            }
            e.component.selectRows(self.selectedRelation, false);
            if(self.domain.screenIsViewOnly || (this.selectedRelation.businessUnit != self.userData.businessUnit)){
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else{
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            e.component.selectRows(self.selectedRelation, false);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if(self.domain.relationDataEdited == false) {
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            }
            if (self.domain.relationDataEdited == true && self.selectedRelation != e.data) {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if(refreshColumnOnly){
                return;
            }
            $.each(columns, function(index, col){
                if(col.dataField === 'loginid'){
                    col.cellTemplate = (container, options) => {
                        if(options.data.loginid){
                            container.append(`${options.data.loginid} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if(options.data.businessUnit == self.userData.businessUnit){
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridLoginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_LOGIN_ID
                        }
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
                    self.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    openGridLoginIdFindForm(index){
        let datagrid = getGridInstance(this.approvalGroupRelationGridContainer);
        let record = datagrid.getKeyByRowIndex(index);
        if (!(this.domain.relationDataEdited && record != this.selectedRelation)) {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
        }
    }

    loginIdFindFormGridClickOK(selectedRows){
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRows && selectedRows[0].loginId){
            //TODO
            this.selectedRelation.loginid = selectedRows[0].loginId;
            this.selectedRelation.firstname = selectedRows[0].firstName;
            this.selectedRelation.lastname = selectedRows[0].lastName;
            this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
            this.domain.relationDataEdited = true;
        }
    }

    saveRelations(params){
        this.planningApprovalTypeFormViewService.saveUpdateApprovalGroup(params).then(result => {
            if(result.message){
                this.showWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else{
                this.originalApprovalGroupRelationGridData = [];
                this.domain.relationDataEdited = false;
                this.loadGridData();
            }
        });

    }

    saveRelationChanges(){
        if(this.selectedRelation.loginid) {
            if(this.originalApprovalGroupRelationGridData.map(item => {return item.loginid}).indexOf(this.selectedRelation.loginid) == this.originalApprovalGroupRelationGridData.map(item => {return item.loginid}).lastIndexOf(this.selectedRelation.loginid)) {
                let params = {
                    gdProgramToLoginList: [this.selectedRelation],
                    businessUnit: this.userData.businessUnit
                }
                this.saveRelations(params)
            } else {
                let warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_APPROVAL_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }
    
    addRelation(){
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            programCode: this.domain.currentSelectedApprovalTypeRecord.programCode,
            loginid: null,
            businessUnit: this.userData.businessUnit,
            origBusinessUnit: this.userData.businessUnit
        }
        this.originalApprovalGroupRelationGridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index = this.originalApprovalGroupRelationGridData.length - 1;
        let dataGrid = getGridInstance(this.approvalGroupRelationGridContainer);
        dataGrid.selectRowsByIndexes(index);
        
    }

    cancelRelationChanges() {
        if(this.isCreatingNewRelation) {
            this.originalApprovalGroupRelationGridData.splice(this.originalApprovalGroupRelationGridData.length - 1, 1);
            if(this.originalApprovalGroupRelationGridData.length > 0) {
                this.selectedRelation =this.originalApprovalGroupRelationGridData[0];
            }
        } else {
            let index = this.originalApprovalGroupRelationGridData.indexOf(this.selectedRelation);
            this.selectedRelation = this.selectedRelationOriginalData;
            this.originalApprovalGroupRelationGridData[index] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_REC_YES_NO, this.enums.MESSAGE_DIALOG_BOX.YESNO)
        .then(response => {
            if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            gdProgramToLogin: this.selectedRelation,
            businessUnit: this.selectedRelation.businessUnit
        }

        this.planningApprovalTypeFormViewService.deleteApprovalGroup(params).then(data => {
            if(data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        })
    }

    removeFromRelationGrid() {
        if(this.originalApprovalGroupRelationGridData && this.originalApprovalGroupRelationGridData.length > 0) {
            let index = this.originalApprovalGroupRelationGridData.indexOf(this.selectedRelation);
            if(index != -1) {
                this.originalApprovalGroupRelationGridData.splice(index, 1);
                if(this.originalApprovalGroupRelationGridData.length > 0) {
                    this.selectedRelation = this.originalApprovalGroupRelationGridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.relationDataEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default PlanningApprovalTypeFormViewController;