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
        this.domain.mode = 'BROWSE';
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
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTcmWorkOrderGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;
        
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
        this.removeFromDB();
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

    // createNewCountryCode() {
    //     this.domain.recordEdited = true;
    //     this.domain.newRecord = true;
    //     this.domain.saveDataDisable = false;
    //     this.$state.go('app.codemaintenance.countrycode.countrycodeformview');
    //     this.Scope.$broadcast('CREATE_COUNTRY_CODE_RECORD');
    // }

    // Cancel editing and restore data state before entering in edit mode
    cancelChange() {
        this.clearDomainFlags();
        this.domain.setBrowseModeButtonState();
        this.Scope.$broadcast('CANCEL_COUNTRY_CODE_CHANGES');

        // if (this.formMode == this.enums.FROM_MODE_EDIT) {
        //     this.currentSelectedRecord.approvalGroup
        //         = this.oldDataForCancel.approvalGroup;
        //     this.currentSelectedRecord.asmntOrder
        //         = this.oldDataForCancel.asmntOrder;
        //     this.currentSelectedRecord.approvals
        //         = this.oldDataForCancel.approvals;
        //     this.currentSelectedRecord.notification
        //         = this.oldDataForCancel.notification;
        // }
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        datagrid.cancelEditData();

        // this.formMode = this.enums.FROM_MODE_BROWSE;

        // this.timeout(() => {
        //     this.setApprovalsBrowseModeBtnState();
        // }, 0)
        this.domain.mode = 'BROWSE';
    }

    // Save the edited changes
    acceptChange() {
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        let that = this;
        // this.currentSelectedRecord.approvalGroup
        //     = this.customEditField.approvalGroup;
        datagrid.saveEditData()
            .done( function(e) {
            //We need to additionaly handle update here,
            //because onRowUpdating will not fire bacase of custom edit template
            // if (that.formMode == that.enums.FROM_MODE_EDIT) {
            //     that.saveAprovalRecord()
            //         .done(() => {

            //         })
            //         .fail(() => {
            //             datagrid.editRow(this.currentRecordIndex);
            //         })
            // }
                console.log('DataGrid Save Event', e);
                that.Scope.$broadcast('TCM_WORK_ORDER_RECORD_CHANGED');
                that.domain.mode = 'BROWSE';
                that.domain.setBrowseModeButtonState();
            });
    }

    insertRowToDB(data) {
        console.log('adding record to db');
        this.dataService.addTcmWorkOrderList(data);
    }

    submitData() {
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        let data = datagrid.getDataSource().items();
        console.log(data);
        //console.log(datagrid.getVisibleRows());

        this.dataService.storeTcmWorkOrderRecord(data);
    }

    // add a new record
    newRecord() {
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        datagrid.addRow();
        this.domain.setNewModeButtonState();
        console.log(datagrid);
        this.domain.mode = 'NEW';
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_COUNTRY_CODE_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.newRecord || this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    childWorkOrderChanged() {
        console.log(this.domain.currentInputField.childWorkOrder);
        let changedChild = this.domain.currentInputField.childWorkOrder;
        if (this.domain.currentSelectedRecord == null || this.domain.currentSelectedRecord == undefined) {
            return;
        }
        if (changedChild === this.domain.currentSelectedRecord.childWorkOrder) {
            return;
        }

        // Update the current object in DB and then update the view
        let updatedRecord = angular.copy(this.domain.currentSelectedRecord);
        updatedRecord.childWorkOrder = changedChild;
        let params = {
            'old': this.domain.currentSelectedRecord,
            'new': updatedRecord
        }
        this.dataService.updateTcmWorkOrderRecord(params)
            .then((result) => {
                this.domain.currentSelectedRecord.childWorkOrder = changedChild;
                this.setRecord(this.domain.currentSelectedRecord);
            })
    }
}

export default TcmWorkOrderController;