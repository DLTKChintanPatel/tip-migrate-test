// LINT_TAG 7D5C8B7C5A966CFCF2BB6AEC9E219A3BD61E66612E11EAF65BEB7A384AA7411F
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../grid/grid.controller';

class DataSegmentController extends ComponentController {
    constructor ( name, dataService, datasegmentdomain, datasegmentservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = datasegmentdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        // this.$stateParams = $stateParams;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dataSegmentService = datasegmentservice;
        this.vari = this.dataService.returnLanguage();
        this.domain.disableNavigation = true;
        this.domain.disableReactivate = true;

        this.validateUnAuthorizedAccess("MDfrmDataSegments953", "NOT_AUTHORIZED");
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
            if (this.domain.accessType != "E") {
                this.domain.viewOnly = true;
            }
        }

        if ( !this.vari ) {
            this.initLanguage( $timeout );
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

    // save data
    saveData() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.segmentScope.$broadcast('CANCEL_DATA');
    }

    createNewSegment() {
        this.domain.elementType = "";
        this.domain.label = "";
        this.segmentScope.$broadcast('CREATE_SEGMENT');
    }

    triggerDelete() {
        this.deleteCustomElement(false);
    }

    deleteCustomElement(confirm) {
        let params = {
            "guiElementsPk": this.domain.currentSelectedDataSegment.guiElementsPk,
            "loginId":       this.userData.loginId,
            "businessUnit":  this.userData.businessUnit
        };
        if (confirm) {
            this.dataSegmentService.deleteCustomElement(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.success) {
                        //let deletedGuiElementsPk = this.domain.currentSelectedDataSegment.guiElementsPk;
                        //this.domain.currentSelectedDataSegment = "";
                        //this.domain.elementType = "";
                        //this.domain.label = "";
                        //if (this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length > 0) {
                        //    for (var i = 0; i < this.domain.dataSegmentGridData.length; i++) {
                        //        if (this.domain.dataSegmentGridData[i] && this.domain.dataSegmentGridData[i].guiElementsPk === deletedGuiElementsPk) {
                        //            this.domain.dataSegmentGridData.splice(i, 1);
                        //            break;
                        //        }
                        //    }
                        //}
                        this.removeFromGrid();
                        this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
                        this.$state.go("app.datasegment.datasegmentlist");
                    }
                }
                angular.element('#customElementDeleteConfirm').modal('hide');
            });
        } else {
            angular.element('#customElementDeleteConfirm').modal('show');
        }
    }

    deleteSegment() {
        this.segmentScope.$broadcast('DELETE_SEGMENT');
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].DATA_SEGMENT);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "guiElementsPk": this.domain.currentSelectedDataSegment.guiElementsPk,
                        "loginId":       this.userData.loginId,
                        "businessUnit":  this.userData.businessUnit
                    };
                    this.dataSegmentService.reactivateCustomElement(params).then(data => {
                        let message = data.message;
                        if (message) {
                            warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (data.success) {
                                this.removeFromGrid();
                                this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
                            }
                        }
                    });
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
        if (record) {
            this.domain.currentSelectedDataSegment = record;
            let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
            let segmentType = segmentTypeList.find( x => x.id === record.elementType );
            this.domain.elementType = segmentType ? segmentType.name : record.elementType;
            this.domain.label = record.label;
            this.segmentScope.$broadcast('SEGMENT_RECORD_CHANGED');
        }
    }

    removeFromGrid() {
        this.domain.dataSegmentGridData.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item, this.domain.currentSelectedDataSegment));
        if (this.domain.dataSegmentGridData.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedDataSegment = null;
            this.domain.elementType = "";
            this.domain.label = "";
        } else if (this.domain.currentRecordIndex == this.domain.dataSegmentGridData.length) {
            this.domain.currentRecordIndex--;
        }
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 && !this.domain.disableNavigation) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) && !this.domain.disableNavigation) ? true : false;
    }
}

export default DataSegmentController;
