// LINT_TAG 1D5983564FC3D761B4262D18542B9330E7CC67369C85BBF10D1D31FF9C03F369
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class SupplierTypeController extends CodeMaintenanceController {
    constructor(suppliertypeservice, dataService, $state, suppliertypedomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('supplierType', dataService, suppliertypedomain, $state, $stateParams, $q, $scope);
        this.domain = suppliertypedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.supplierTypeService = suppliertypeservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record) {
        if (!this.domain.newRecord) {
            let params = {
                "code":                 record.vendorType,
                "description":          record.vendorTypeDesc,
                "isDescriptionChanged": true,
                "businessUnit":         record.businessUnit
            };
            this.dataService.updateSupplierType(params)
                .then(data => {
                    data = data.data;
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.currentSelectedRecord = data.srVendorType;
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.srVendorType );
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.srVendorType;
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }
                });
        } else {
            let params = {
                "code":         record.vendorType,
                "description":  record.vendorTypeDesc,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.createSupplierType(params).then(data => {
                data = data.data;
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message == "DUPLICATE_SUPPLIER_TYPE") {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_SUPPLIER_TYPE);
                        angular.element('#warningMess').modal('show');
                    } else if (data.message == "INACTIVE_SUPPLIER_TYPE_ACCESSED") {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].INACTIVE_SUPPLIER_TYPE_ACCESSED);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.srVendorType;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.srVendorType );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.srVendorType;
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            });
        }
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "code":         this.domain.currentSelectedRecord.vendorType,
            "description":  this.domain.currentSelectedRecord.vendorTypeDesc,
            "doDeleteCode": true,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.deleteSupplierType(params).then(data => {
            $log.info('Received: ', data);
            data = data.data;
            if (data.message && data.message == "SUPPLIER_IS_BEING_USED") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].SUPPLIER_IS_BEING_USED);
                angular.element('#warningMess').modal('show');
            } else if (data.message) {
                this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
            } else {
                this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                if (this.domain.originalGridData.length > 0) {
                    if (this.domain.currentRecordIndex == 0) {
                        this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                    } else {
                        this.domain.currentRecordIndex--;
                        this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('DELETE_DATA');
                } else {
                    this.domain.currentSelectedRecord = null;
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            }
        });
    }

    reactivateSegment() {
        $log.info('reactivating Ccode');
        let params = {
            "code":         this.domain.currentSelectedRecord.vendorType,
            "description":  this.domain.currentSelectedRecord.vendorTypeDesc,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.reactivateSupplierType(params).then(data =>{
            data = data.data;
            if (data.message && data.message == "SUPPLIER_NOT_FOUND") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].SUPPLIER_NOT_FOUND);
                angular.element('#warningMess').modal('show');
            } else if (data.message) {
                this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
            } else {
                this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                if (this.domain.originalGridData.length > 0) {
                    if (this.domain.currentRecordIndex == 0) {
                        this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                    } else {
                        this.domain.currentRecordIndex--;
                        this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('DELETE_DATA');
                } else {
                    this.domain.currentSelectedRecord = null;
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            }
        });
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.codemaintenance.suppliertype.suppliertypelist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.suppliertype.suppliertypequery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.suppliertype.suppliertypeformview');
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SUPPLIER_TYPE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default SupplierTypeController;

// loadSupplierTypeList(){
//     let params = {
//         businessUnit : this.userData.businessUnit,
//         allowQueryLbuCodeMaint : this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
//     }
//     this.supplierTypeService.getSupplierType(params)
//         .then(data => {
//             $log.info('Received: ', data);
//             if (data.message) {
//                 this.$state.go('error', { data: data.message });
//                 // this.warningMessage = "";
//                 // angular.element('#warningMess').modal('show');
//             }
//             this.supplierTypeListGridData = data.srVendorTypeList;
//     });
// }

// saveRow(row){
// let params = {
//     code : row.vendorType,
//     description : row.vendorTypeDesc,
//     isDescriptionChanged : true,
//     businessUnit : this.userData.businessUnit
// }
// this.supplierTypeService.updateSupplierType(params)
//         .then(data => {
//             $log.info('Received: ', data);
//             if (data.message) {
//                 this.warningMessage = data.message;
//                 angular.element('#warningMess').modal('show');
//             } else {
//                 this.loadSupplierTypeList();
//             }
//     });
// }

// deleteRow(row, defer){
// let params = {
//     code : row.vendorType,
//     description : row.vendorTypeDesc,
//     doDeleteCode : true,
//     businessUnit : this.userData.businessUnit
// }
// this.supplierTypeService.deleteSupplierType(params).then(data => {
//             $log.info('Received: ', data);
//             if (data.message) {
//                 this.warningMessage = data.message;
//                 // angular.element('#warningMess').modal('show');
//                 defer.reject(this.warningMessage);
//             }else{
//                 defer.resolve();
//             }
//     });;
// }

// insertRow(row, defer, e){
// let params = {
//     code : row.vendorType,
//     description : row.vendorTypeDesc,
//     businessUnit : this.userData.businessUnit
// }
// this.supplierTypeService.createSupplierType(params).then(data => {
//             $log.info('Received: ', data);
//             if (data.message) {
//                 if(data.message == "INACTIVE_SUPPLIER_TYPE_ACCESSED"){
//                     $log.info('inactive supplier type message');
//                     angular.element('#confirmMess').modal('show');
//                     defer.reject("Attempting to Reactivate");
//                     e.cancel=true;
//                 }
//                 else{
//                     this.warningMessage = data.message;
//                     defer.reject(this.warningMessage);
//                 }
//             }else{
//                 defer.resolve();
//                 this.loadSupplierTypeList();
//             }
//     });;
// }

// reactivate(){
//     $log.info('reactivating Supplier Type');
// let params = {
//     code : this.insertRowData.data.vendorType,
//     description : this.insertRowData.data.vendorTypeDesc,
//     businessUnit : this.userData.businessUnit
// }
// this.supplierTypeService.reactivateSupplierType(params).then(data =>{
//         this.insertRowData.data.vendorTypeDesc = data.srVendorType.vendorTypeDesc;
//         this.insertRowData.data.dateRevised = data.srVendorType.dateRevised;
//         this.insertRowData.data.revisedBy = data.srVendorType.revisedBy;
//         $log.info('Received: ', data);
//         this.supplierTypeListGridData.splice(this.supplierTypeListGridData.length-1, 0, this.insertRowData.data);
//         getGridInstance(this.gridContainer).refresh();
//     });
// }

// drilldownRevisedBy(index) {
//     let datagrid = getGridInstance(this.gridContainer);
//     let key = datagrid.getKeyByRowIndex(index);
//     if (key) {
//         datagrid.byKey(key).then(data => {
//             this.viewInfoDrilldown(data.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
//         });
//     }
// }

