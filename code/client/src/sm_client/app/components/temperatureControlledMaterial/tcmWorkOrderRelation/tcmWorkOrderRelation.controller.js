'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import {getGridInstance} from '../../grid/grid.controller';
import {openWorkOrderFindForm} from '../../common/workOrderFindForm/workOrderFindForm.controller';

class TcmWorkOrderRelationController extends ComponentController {
    constructor(name, dataService, tcmWorkOrderRelationDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.Scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain = tcmWorkOrderRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.domain.mode = this.enums.FROM_MODE_BROWSE;
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;

        self.tcmWorkOrderGridContainer = this.enums.WORK_ORDER_RELATION_GRID_CONTAINER;
        self.tcmWorkOrderGridListGenericName = this.enums.WORK_ORDER_RELATION_GRID_GENERIC_NAME;
        self.tcmWorkOrderGridCanEdit = false;

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info('TcmWorkOrder tip:logout');
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.activate();
    }

    // Grid Row Control (Navigation, Add, Delete)
    prevRecord() {      
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    nextRecord() { 
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTcmWorkOrderGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    firstRecord() {
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    lastRecord() {
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTcmWorkOrderGridResults.length - 1;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.updateInputField();
        this.Scope.$broadcast('TCM_WORK_ORDER_RECORD_CHANGED');
    }

    updateInputField() {
        this.domain.currentInputField = angular.copy(this.domain.currentSelectedRecord);
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        this.removeFromGrid();
    }

    removeFromGrid() {
        this.domain.currentTcmWorkOrderGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item,this.domain.currentSelectedRecord));
        if (this.domain.currentTcmWorkOrderGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentTcmWorkOrderGridResults.length) {
            this.domain.currentRecordIndex--;
        }
        this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
    }

    // Cancel editing and restore data state before entering in edit mode
    cancelChange() {
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        if (this.domain.mode = this.enums.FROM_MODE_EDIT) {
            datagrid.cancelEditData();   
        }

        this.domain.mode = this.enums.FROM_MODE_BROWSE;
        this.domain.setBrowseModeButtonState();
    }

    // Save the edited changes
    acceptChange() {
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        let that = this;
        if (this.domain.mode == this.enums.FROM_MODE_EDIT) {
            // save EDITED data
            let changedChild = this.domain.currentInputField.childWorkOrder;
            if (changedChild) {
                // valid update. only uncommited change can be cancelled
                this.domain.currentSelectedRecord.childWorkOrder = changedChild;    // change current child
                this.domain.mode = this.enums.FROM_MODE_BROWSE;
                this.domain.setBrowseModeButtonState();
                this.Scope.$broadcast("TCM_WORK_ORDER_RECORD_CHANGED");
            } else {
                // HANDLE ERROR
                this.domain.currentInputField.childWorkOrder = angular.copy(this.domain.currentSelectedRecord.childWorkOrder);
                // set focus to child input 
                angular.element("#tcmWorkOrderChildInput").focus();
            }
        } else if (this.domain.mode == this.enums.FROM_MODE_NEW) {
            // save NEWLY INSERTED data. validate new input. reload grid
            let parent = that.domain.currentInputField.parentWorkOrder;
            let child = that.domain.currentInputField.childWorkOrder;
            let params = {
                parentWorkOrder : parent,
                childWorkOrder  : child
            }
            if (that.dataService.checkTcmNewRecordValidity(params)) {
                // save to domain buffer. get other datas from DS and push the other datas into the buffer
                // TODO: Do this using datagrid/originalGridData only. 
                
                that.domain.currentBuffer.push(params);
                //that.domain.originalGridData.push(params);
                that.Scope.$broadcast('NEW_QUERY');
                that.domain.mode = that.enums.FROM_MODE_BROWSE;
                that.domain.setBrowseModeButtonState();
            } else {
                // invalid data inserted
                // show WARNING MODAL and handle error
            }
        }
    }

    // clicked on SUBMIT button
    submitData() {
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        let data = datagrid.getDataSource().items();
        console.log(data);
        //console.log(datagrid.getVisibleRows());

        this.dataService.storeTcmWorkOrderRecord(data);
        this.domain.mode = this.enums.FROM_MODE_BROWSE;
        this.domain.setBrowseModeButtonState();
        this.domain.currentBuffer = [];
    }

    // clicked on CANCEL button
    cancelAllChanges() {
        this.domain.mode = this.enums.FROM_MODE_BROWSE;
        this.domain.setBrowseModeButtonState();
        this.domain.currentBuffer = [];
        this.queryData();
    }


    // add a new record
    newRecord() {
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        //datagrid.addRow();
        this.domain.setNewModeButtonState();
        console.log(datagrid);
        this.domain.mode = this.enums.FROM_MODE_NEW;
        this.domain.currentInputField.parentWorkOrder = "";
        this.domain.currentInputField.childWorkOrder = "";
        // To-Do
        // FIND SOME BETTER WAY TO CLEAR GRID INSTEAD OF ISSUING A NEW QUERY
        this.queryData();
    }

    parentWorkOrderFindForm() {
        openWorkOrderFindForm(this, 'parent');
    }

    childWorkOrderFindForm() {
        openWorkOrderFindForm(this, 'child');
    }

    queryData() {
        this.Scope.$broadcast('NEW_QUERY');
        //this.domain.setBrowseModeButtonState();
    }

    selectParentWorkOrderFind(data) {
        console.log(data);
        this.domain.currentInputField.parentWorkOrder = data.workOrder;
    }
    selectChildWorkOrderFind(data) {
        console.log(data);
        this.domain.currentInputField.childWorkOrder = data.workOrder;
    }

    handleKeypressOnParentWorkOrder(keypressEvent) {
        if (keypressEvent.keyCode == 13 || keypressEvent.keyCode == 9) {
            keypressEvent.preventDefault();
            this.queryData();
        }
    } 

    // when childWorkOrder input box is changed
    childWorkOrderChanged() {
        if (this.domain.mode == this.enums.FROM_MODE_BROWSE) {
            this.domain.mode = this.enums.FROM_MODE_EDIT;
            this.domain.setEditModeButtonState();
        }

        // STOP QUERY TOO ??
    }
}

export default TcmWorkOrderRelationController;