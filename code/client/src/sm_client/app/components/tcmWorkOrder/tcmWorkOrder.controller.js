'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import {getGridInstance} from '../grid/grid.controller';
import {openWorkOrderFindForm} from '../common/workOrderFindForm/workOrderFindForm.controller';
import controller from '../common/workOrderFindForm/workOrderFindForm.controller';

class TcmWorkOrderController extends ComponentController {
    constructor(name, dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, controller, $compile) {
        super(name, dataService, $state, $q, $scope);
        this.findFormCtrl = new controller($stateParams, $state,$q, $scope, $compile, dataService)
        this.Scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain = tcmWorkOrderDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.domain.mode = this.enums.FROM_MODE_BROWSE;
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;

        self.tcmWorkOrderGridContainer = "tcmWorkOrderGridContainer";
        self.tcmWorkOrderGridListGenericName = "tcmWorkOrderGridListGenericName";
        self.tcmWorkOrderGridCanEdit = true;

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
        // let params = {
        //     gCountryCode: {
        //         ...this.domain.currentSelectedRecord,
        //         rstatus: 'I'
        //     }
        // };

        // this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
        //     if (!data.success) {
        //         let warningMessage = data.message;
        //         this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     } else {
        //         this.removeFromGrid();
        //     }
        // });
        this.removeFromGrid();
    }

    removeFromGrid() {
        //this.removeFromDB();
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

    // remove from db
    removeFromDB(idx) {
        console.log('removing record from db');
        this.dataService.deleteTcmWorkOrderRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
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
        // this.currentSelectedRecord.approvalGroup
        //     = this.customEditField.approvalGroup;
        if (this.domain.mode == this.enums.FROM_MODE_EDIT) {
            // save EDITED data
            // datagrid.saveEditData()
            //     .done( function(e) {
            //         console.log('DataGrid Save Event', e);
            //         that.Scope.$broadcast('TCM_WORK_ORDER_RECORD_CHANGED');
            //         that.domain.mode = that.enums.FROM_MODE_BROWSE;
            //         that.domain.setBrowseModeButtonState();
            //     });
            let changedChild = this.domain.currentInputField.childWorkOrder;
            if (changedChild) {     // PERFORM VALIDATION HERE
                // valid update
                // copy current selected row from datagrid and delete it
                // disable FF and Refresh button
                // replace the child and store the copied record in currentBuffer
                // let modifiedRecord = angular.copy(this.domain.currentSelectedRecord);
                // this.removeFromGrid();
                // modifiedRecord.childWorkOrder = changedChild;
                // this.domain.currentBuffer.push(modifiedRecord);
                

                // only uncommited change can be cancelled
                // change in the datagrid
                this.domain.currentSelectedRecord.childWorkOrder = changedChild;    // change current child
                
                this.domain.mode = this.enums.FROM_MODE_BROWSE;
                this.domain.setBrowseModeButtonState();

                this.Scope.$broadcast("TCM_WORK_ORDER_RECORD_CHANGED");
            } else {
                // HANDLE ERROR
                this.domain.currentInputField.childWorkOrder = angular.copy(this.domain.currentSelectedRecord.childWorkOrder);
                // set focus to child input 
                angular.element("#tcmWorkOrder-childInput").focus();
            }
        } else if (this.domain.mode == this.enums.FROM_MODE_NEW) {
            // save NEWLY INSERTED data
            // take work orders from input
            // validate using DS call
            // reload the grid again
            let parent = that.domain.currentInputField.parentWorkOrder;
            let child = that.domain.currentInputField.childWorkOrder;
            let params = {
                'parentWorkOrder' : parent,
                'childWorkOrder'  : child
            }
            if (that.dataService.checkTcmNewRecordValidity(params)) {
                // save to domain buffer
                /*
                    Actually get other datas from DS and push the other datas into the buffer
                */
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

    insertRowToDB(data) {
        console.log('adding record to db');
        this.dataService.addTcmWorkOrderList(data);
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
        this.findFormCtrl.openForm(this, 'parent');
    }

    childWorkOrderFindForm() {
        this.findFormCtrl.openForm(this, 'child');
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

    // Will be required if drop down is needed for child work order
    // childWorkOrderChanged() {
    //     console.log(this.domain.currentInputField.childWorkOrder);
    //     let changedChild = this.domain.currentInputField.childWorkOrder;
    //     if (this.domain.currentSelectedRecord == null || this.domain.currentSelectedRecord == undefined) {
    //         return;
    //     }
    //     if (changedChild === this.domain.currentSelectedRecord.childWorkOrder) {
    //         return;
    //     }

    //     // Update the current object in DB and then update the view
    //     let updatedRecord = angular.copy(this.domain.currentSelectedRecord);
    //     updatedRecord.childWorkOrder = changedChild;
    //     let params = {
    //         'old': this.domain.currentSelectedRecord,
    //         'new': updatedRecord
    //     }
    //     this.dataService.updateTcmWorkOrderRecord(params)
    //         .then((result) => {
    //             this.domain.currentSelectedRecord.childWorkOrder = changedChild;
    //             this.setRecord(this.domain.currentSelectedRecord);
    //         })
    // }
}

export default TcmWorkOrderController;