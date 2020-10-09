// LINT_TAG 6A09A7D529FD6A9E345BE98BC95BE79E35A4B84038B398048E3CD8976BA99977
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class QualitativeIndicatorController extends CodeMaintenanceController {
    constructor(qualitativeindicatorservice, dataService, $state, qualitativeindicatordomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('qualitativeIndicator', dataService, qualitativeindicatordomain, $state, $stateParams, $q, $scope);
        this.domain = qualitativeindicatordomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.qualitativeIndicatorService = qualitativeindicatorservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        // does not currently have state params access type
        // if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
        //     this.domain.viewOnly = false;
        // } else {
        //     this.domain.viewOnly = true;
        // }
        this.domain.viewOnly = this.userData.menuAccessMap.SRfrmQualitativeIndicator467.accessType != "E";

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
                "code":                 record.qicCode,
                "description":          record.qicDesc,
                "isDescriptionChanged": true,
                "loginId":              this.userData.loginId,
                "businessUnit":         record.businessUnit
            };
            this.dataService.updateQICCode(params)
                .then(data => {
                    data = data.data;
                    $log.info('Received: ', data);
                    if (data.message) {
                        if (data.message == "QIC_NOT_FOUND_FOR_RELATION") {
                            this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].QIC_NOT_FOUND_FOR_RELATION);
                            angular.element('#warningMess').modal('show');
                        } else {
                            this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                            angular.element('#warningMess').modal('show');
                        }
                    } else {
                        this.domain.currentSelectedRecord = data.srQICCodes;
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.srQICCodes );
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.srQICCodes;
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }
                });
        } else {
            let params = {
                "code":         record.qicCode,
                "description":  record.qicDesc,
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.createQICCode(params).then(data => {
                data = data.data;
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message == "DUPLICATE_QIC_CODE") {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_QIC_CODE);
                        angular.element('#warningMess').modal('show');
                    } else if (data.message == "INACTIVE_QUALITY_INDICATOR_CODE_ACCESSED") {
                        this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].INACTIVE_QUALITY_INDICATOR_CODE_ACCESSED);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.segmentScope.$emit("SET_WARNING_MESS", data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.srQICCodes;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.srQICCodes );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.srQICCodes;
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
            "code":         this.domain.currentSelectedRecord.qicCode,
            "description":  this.domain.currentSelectedRecord.qicDesc,
            "doDeleteCode": true,
            "loginId":      this.userData.loginId,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.deleteQICCodes(params).then(data => {
            $log.info('Received: ', data);
            data = data.data;
            if (data.message && data.message == "QIC_NOT_FOUND_FOR_RELATION") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].QIC_NOT_FOUND_FOR_RELATION);
                angular.element('#warningMess').modal('show');
            } else if (data.message && data.message == "QIC_IS_USED_BY_SR") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].QIC_IS_USED_BY_SR);
                angular.element('#warningMess').modal('show');
            } else if (data.message && data.message == "QIC_IS_USED_BY_SUPPLIER") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].QIC_IS_USED_BY_SUPPLIER);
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
            "code":         this.domain.currentSelectedRecord.qicCode,
            "description":  this.domain.currentSelectedRecord.qicDesc,
            "loginId":      this.userData.loginId,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.reactivateQICCode(params).then(data =>{
            data = data.data;
            if (data.message && data.message == "QIC_NOT_FOUND") {
                this.segmentScope.$emit("SET_WARNING_MESS", this.vari[0].QIC_NOT_FOUND);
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
        this.$state.go('app.codemaintenance.qualitativeindicator.qualitativeindicatorlist');
    }

    navToQueryTab() {
        this.$state.go('app.codemaintenance.qualitativeindicator.qualitativeindicatorquery');
    }

    navToFormViewTab() {
        this.$state.go('app.codemaintenance.qualitativeindicator.qualitativeindicatorformview');
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].QUALITATIVE_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSegment();
                }
            });
    }
}

export default QualitativeIndicatorController;

// loadQICCodeList(){
//     let params = {
//         businessUnit : this.userData.businessUnit,
//         allowQueryLbuCodeMaint : this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
//     }
//     this.qualitativeIndicatorService.getQICCodesList(params)
//         .then(data => {
//             $log.info('Received: ', data);
//             if (data.message) {
//                 this.$state.go('error', { data: data.message });
//                 // this.warningMessage = "";
//                 // angular.element('#warningMess').modal('show');
//             }
//             this.qICCodesListGridData = data.srQICCodeList;
//     });
// }

// saveRow(row){
// let params = {
//     code : row.qicCode,
//     description : row.qicDesc,
//     isDescriptionChanged : true,
//     loginId : this.userData.loginId,
//     businessUnit : this.userData.businessUnit
// }
// this.qualitativeIndicatorService.updateQICCode(params)
//         .then(data => {
//             $log.info('Received: ', data);
//             if (data.message) {
//                 this.warningMessage = data.message;
//                 angular.element('#warningMess').modal('show');
//             } else {
//                 this.loadQICCodeList();
//             }
//         });
// }

// deleteRow(row, defer){
// let params = {
//     code : row.qicCode,
//     description : row.qicDesc,
//     doDeleteCode : true,
//     loginId : this.userData.loginId,
//     businessUnit : this.userData.businessUnit
// }
// this.qualitativeIndicatorService.deleteQICCodes(params).then(data => {
//             $log.info('Received: ', data);
//             if (data.message) {
//                 this.warningMessage = data.message;
//                 // angular.element('#warningMess').modal('show');
//                 defer.reject(this.warningMessage);
//             }else{
//                 defer.resolve();
//             }
//     });
// }

// insertRow(row, defer, e){
// let params = {
//     code : row.qicCode,
//     description : row.qicDesc,
//     loginId : this.userData.loginId,
//     businessUnit : this.userData.businessUnit
// }
// this.qualitativeIndicatorService.createQICCode(params).then(data => {
//             $log.info('Received: ', data);
//             if (data.message) {
//                 if(data.message == "INACTIVE_QUALITY_INDICATOR_CODE_ACCESSED"){
//                     $log.info('inactive code message');
//                     angular.element('#confirmMess').modal('show');
//                     defer.reject("Attempting to reactivate");
//                     e.cancel=true;
//                 }
//                 else{
//                     this.warningMessage = data.message;
//                     defer.reject(this.warningMessage);
//                 }
//             }else{
//                 defer.resolve();
//                 this.loadQICCodeList();
//             }
//     });
// }

// reactivate(){
//     $log.info('reactivate QICCode');
// let params ={
//     code : this.insertRowData.data.qicCode,
//     description : this.insertRowData.data.qicDesc,
//     loginId : this.userData.loginId,
//     businessUnit : this.userData.businessUnit
// }
// this.qualitativeIndicatorService.reactivateQICCode(params).then(data =>{
//         this.insertRowData.data.qicDesc = data.srQICCodes.qicDesc;
//         this.insertRowData.data.revisedBy = data.srQICCodes.revisedBy;
//         this.insertRowData.data.dateRevised = data.srQICCodes.dateRevised;
//         $log.info('Received: ', data);
//         this.qICCodesListGridData.splice(this.qICCodesListGridData.length-1, 0, this.insertRowData.data);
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

