// LINT_TAG A231EEDF2EBA35C88651AF5BC9FC217812ED008BBC14405AAF25B3C416B5CFDF
'use strict';
import $log from 'hlog';
import TitleOccupationController from '../titleOccupation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TitleOccupationDetailsController extends TitleOccupationController {
    constructor(titleOccupationDetailsService, dataService, $state, titleOccupationDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('titleoccupationdetails', dataService, titleOccupationDomain, titleOccupationDetailsService, $state, $stateParams, $q, $scope);
        super.activate();
        this.titleOccupationDetailsService = titleOccupationDetailsService;
        this.domain = titleOccupationDomain;
        this.dataService = dataService;
        this.domain.reactivateDisable = false;
        this.initializeVariables();
        let self = this;

        $scope.$on('tip:logout', () => {
            $log.info("titleOccupationDetail tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });


        let accessType = this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType;
        if (accessType == 'E') {
            this.readOnly = false;
        } else {
            this.readOnly = true;
        }

        $scope.$on('SAVE_DATA', function (event, arg) {
            self.saveData();
        });
        $scope.$on('CREATE_TITLE_OCCUPATION', function (event, args) {
            self.createNewTitleOccupation();
        });
        $scope.$on('DELETE_TITLE_OCCUPATION', function (event, args) {
            self.deleteTitleOccupation();
        });
        $scope.$on('REACTIVATE_TITLE_OCCUPATION', function (event, args) {
            self.reactivateTitleOccupation();
        });
        $scope.$on('CANCEL_CHANGES', function (event, args) {
            self.cancelChanges();
        });
        $scope.$on('TITLE_OCCUPATION_RECORD_CHANGED', function (event, arg) {
            self.initializeVariables();
        });
    }

    reactivateTitleOccupation() {
        this.titleOccupationRecord = angular.copy(this.titleOccupationRecord);
        this.titleOccupationRecord.rstatus = "A";
        this.domain.isDataModified = true;
        this.saveData();
    }

    createNewTitleOccupation() {
        this.originalTitleOccupation = this.domain.currentSelectedTitleOccupationRecord;
        this.domain.currentSelectedTitleOccupationRecord = {};
        this.titleOccupationRecord = this.domain.currentSelectedTitleOccupationRecord;
        this.titleOccupationRecord.snSpecInstructionsPk = 0;
        this.titleOccupationRecord.partNumber = "";
        this.titleOccupationRecord.operationCode = "";
        this.titleOccupationRecord.rstatus = "A";
        this.titleOccupationRecord.businessUnit = this.userData.businessUnit;
        this.titleOccupationRecord.routeCode = null;
        this.titleOccupationRecord.workOrder = "";
        this.titleOccupationRecord.partRevision = "";
        this.titleOccupationRecord.specInstRev = 1;
        this.titleOccupationRecord.whoModified = this.userData.loginId;
        this.dateModified = "";

        this.domain.isDataModified = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.isTitleOccupationCommentUpdated = false;
        this.domain.isCreatingNewTitleOccupation = true;
        this.screenIsViewOnly = false;
    }

    cancelChanges() {
        this.domain.currentSelectedTitleOccupationRecord = angular.copy(this.originalTitleOccupation);
        this.initializeVariables();
        this.domain.isDataModified = false;
        this.domain.isCreatingNewTitleOccupation = false;
    }

    deleteTitleOccupation() {
        this.titleOccupationRecord = angular.copy(this.titleOccupationRecord);
        this.titleOccupationRecord.rstatus = "I";
        this.domain.isDataModified = true;
        this.saveData();
    }

    initializeVariables() {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.reactivateDisable = false;
        this.domain.auditTrailDisable = true;
        this.domain.isCreatingNewTitleOccupation = false;
        this.titleOccupationRecord = this.domain.currentSelectedTitleOccupationRecord ? this.domain.currentSelectedTitleOccupationRecord : {};
        this.originalTitleOccupation = angular.copy(this.titleOccupationRecord);
        this.dateModified = this.titleOccupationRecord.dateModified ? this.dateToFrmtDate(this.titleOccupationRecord.dateModified) : null;
        this.originalrStatus = this.domain.currentSelectedTitleOccupationRecord ? this.domain.currentSelectedTitleOccupationRecord.rstatus : 'A';
        this.checkForEditable();
        this.loadTitleOccupation();
    }

    checkForEditable() {
        this.screenIsViewOnly = false;
        if (!this.userData.menuAccessMap.SNfrmSnSpecInstruct218) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_TITLE_OCCUPATIONS;
            this.$state.go('error', { "data": this.warningMessage });
        } else {
            this.screenIsViewOnly = this.titleOccupationRecord.rStatus == "I" || !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType || this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V";
            this.domain.deleteDisable = this.screenIsViewOnly;
            this.domain.recreateDisable = !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType || this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V";
            this.domain.createNewDisable = !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType || this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V";
        }
    }

    loadTitleOccupation() {
    }

    saveData() {
        if (this.domain.isDataModified) {
            let params = {
                acPersonnelTitlePk: this.titleOccupationRecord.acPersonnelTitlePk,
                personnelTitle: this.titleOccupationRecord.personnelTitle,
                personnelTitleDesc: this.titleOccupationRecord.personnelTitleDesc,
                rStatus: this.titleOccupationRecord.rstatus
            };
            this.titleOccupationDetailsService.saveOrUpdateTitleOccupationData(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#titleOccupationDetailsWarningModal").modal("show");
                } else {
                    this.domain.isCreatingNewTitleOccupation = true;
                    this.domain.isDataModified = false;
                    this.domain.saveDataDisable = true;
                    Object.assign(this.titleOccupationRecord, {
                        personnelTitle: '',
                        personnelTitleDesc: '',
                    });
                    this.updateTitleOccupationGridData();
                    this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
                    this.originalTitleOccupation = angular.copy(this.titleOccupationRecord);
                    this.loadTitleOccupation();
                    this.checkForEditable();
                }
            });
        }
    }

    updateTitleOccupationGridData() {
        if (this.titleOccupationRecord.specInstRev > 1) {
            if (this.domain.titleOccupationGridData && this.domain.titleOccupationGridData.length > 0) {
                let rowIndex = this.domain.titleOccupationGridData.indexOf(this.domain.currentSelectedTitleOccupationRecord);
                if (rowIndex > -1) {
                    if (this.titleOccupationRecord.rstatus == this.originalrStatus) {
                        this.domain.titleOccupationGridData[rowIndex] = this.titleOccupationRecord;
                    } else {
                        this.domain.titleOccupationGridData.splice(rowIndex, 1);
                    }
                } else if (this.titleOccupationRecord.rstatus == this.originalrStatus) {
                    this.domain.titleOccupationGridData.push(this.titleOccupationRecord);
                }
            } else if (this.domain.titleOccupationGridData && this.titleOccupationRecord.rstatus == this.originalrStatus) {
                this.domain.titleOccupationGridData.push(this.titleOccupationRecord);
            }
            if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 0) {
                let rowIndex = this.domain.currentTitleOccupationGridResults.indexOf(this.domain.currentSelectedTitleOccupationRecord);
                if (rowIndex > -1) {
                    if (this.titleOccupationRecord.rstatus == this.originalrStatus) {
                        this.domain.currentTitleOccupationGridResults[rowIndex] = this.titleOccupationRecord;
                    } else {
                        this.domain.currentTitleOccupationGridResults.splice(rowIndex, 1);
                    }
                } else if (this.titleOccupationRecord.rStatus == this.originalrStatus) {
                    this.domain.currentTitleOccupationGridResults.push(this.titleOccupationRecord);
                }
            } else if (this.domain.currentTitleOccupationGridResults && this.titleOccupationRecord.rstatus == this.originalrStatus) {
                this.domain.currentTitleOccupationGridResults.push(this.titleOccupationRecord);
            }

            if (this.titleOccupationRecord.rStatus == 'I' && this.originalrStatus == 'A') {
                this.domain.currentSelectedTitleOccupationRecord = {};
                this.titleOccupationRecord = {};
                this.$state.go("app.codemaintenance.titleoccupation.titleoccupationlist");
            }
        } else {
            if (this.titleOccupationRecord.rStatus == this.originalrStatus) {
                this.domain.titleOccupationGridData.push(this.titleOccupationRecord);
                this.domain.currentTitleOccupationGridResults.push(this.titleOccupationRecord);
            }
        }
    }

    onRecordChange() {
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.isDataModified = true;
        this.domain.navigationDisabled = true;
        this.domain.saveDataDisable = false;
    }
}

export default TitleOccupationDetailsController;
