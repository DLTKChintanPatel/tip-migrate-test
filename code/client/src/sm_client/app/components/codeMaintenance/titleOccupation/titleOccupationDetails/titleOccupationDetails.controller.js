// LINT_TAG 7A99D73455D7CE9F123281355C5DFB11B4C43BF13B5B97A0BF7ED905DA331E39
'use strict';
import $log from 'hlog';
import TitleOccupationController from '../titleOccupation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TitleOccupationDetailsController extends TitleOccupationController {
    constructor(titleOccupationDetailsService, dataService, $state, titleOccupationDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('titleoccupationdetails', dataService, titleOccupationDomain, titleOccupationDetailsService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        super.activate();
        this.titleOccupationDetailsService = titleOccupationDetailsService;
        this.domain = titleOccupationDomain;
        this.dataService = dataService;
        this.domain.reactivateDisable = false;
        this.initializeVariables();
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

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

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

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
        this.domain.currentSelectedTitleOccupationRecord = {};
        this.titleOccupationRecord = this.domain.currentSelectedTitleOccupationRecord;
        this.titleOccupationRecord.rstatus = "A";
        this.titleOccupationRecord.acPersonnelTitlePk = 0;
        this.titleOccupationRecord.personnelTitle = "";
        this.titleOccupationRecord.personnelTitleDesc = "";
        this.titleOccupationRecord.businessUnit = this.userData.businessUnit;

        this.domain.isDataModified = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.navigationDisabled = true;
        this.domain.isCreatingNewTitleOccupation = true;
        this.domain.newRecord = true;
        this.screenIsViewOnly = false;
    }

    cancelChanges() {
        this.domain.currentSelectedTitleOccupationRecord = angular.copy(this.originalTitleOccupation);
        if(this.domain.newRecord == true) {
            this.domain.currentSelectedTitleOccupationRecord = this.domain.originalTitleOccupationRecord;
        }
        this.domain.isCreatingNewTitleOccupation = false;
        this.domain.isDataModified = false;
        this.initializeVariables();
    }

    deleteTitleOccupation() {
        this.titleOccupationRecord = angular.copy(this.titleOccupationRecord);
        this.titleOccupationRecord.rstatus = "I";
        this.domain.isDataModified = true;
        this.saveData();
    }

    initializeVariables() {
        if(this.domain.isCreatingNewTitleOccupation == false){
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.reactivateDisable = false;
            this.domain.auditTrailDisable = true;
            this.domain.navigationDisabled = false;
            this.domain.isCreatingNewTitleOccupation = false;
        }

        this.titleOccupationRecord = this.domain.currentSelectedTitleOccupationRecord ? this.domain.currentSelectedTitleOccupationRecord : {};
        this.originalTitleOccupation = angular.copy(this.titleOccupationRecord);
        this.originalrStatus = this.domain.currentSelectedTitleOccupationRecord ? this.domain.currentSelectedTitleOccupationRecord.rstatus : 'A';
        this.checkForEditable();
    }

    checkForEditable() {
        this.screenIsViewOnly = false;
        if (!this.userData.menuAccessMap.ACfrmAcPersonnelTitle330) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_TITLE_OCCUPATIONS;
            this.$state.go('error', { "data": this.warningMessage });
        } else {
            this.screenIsViewOnly = this.titleOccupationRecord.rstatus == "I" || !this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType || this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType == "V";
            this.domain.deleteDisable = this.screenIsViewOnly;
            this.domain.recreateDisable = !this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType || this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType == "V";
            this.domain.createNewDisable = !this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType || this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType == "V";
        }
    }

    saveData() {
        if (this.titleOccupationRecord.personnelTitle) {
            let params = {
                acPersonnelTitlePk: this.titleOccupationRecord.acPersonnelTitlePk,
                personnelTitle: this.titleOccupationRecord.personnelTitle,
                personnelTitleDesc: this.titleOccupationRecord.personnelTitleDesc,
                rStatus: this.titleOccupationRecord.rstatus,
                reactivate: false
            };
            this.titleOccupationDetailsService.saveOrUpdateTitleOccupationData(params).then(data => {
                if (data.message == "ACTIVE_RECORD_EXIST") {
                    let warningMessage = this.vari[0].ACTIVE_TITLE_RECORD_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message == "INACTIVE_RECORD_EXIST") {
                    let warningMessage = this.vari[0].INACTIVE_TITLE_RECORD_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } 
                else if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {                    
                    this.domain.isDataModified = false;
                    this.domain.saveDataDisable = true;
                    this.domain.createNewDisable = false;
                    this.domain.deleteDisable = false;
                    this.domain.reactivateDisable = false;
                    this.domain.navigationDisabled = false;
                    this.titleOccupationRecord = data.acPersonnelTitle
                    this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
                    this.originalTitleOccupation = angular.copy(this.titleOccupationRecord);
                    this.updateTitleOccupationGridData();
                    this.checkForEditable();
                    this.domain.newRecord = false;
                }
            });
        }
        else{
            let warningMessage = this.vari[0].ENTER_PERSONNEL_TITLE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    updateTitleOccupationGridData() {
        // if (this.titleOccupationRecord.specInstRev > 1) {
            if (this.domain.titleOccupationGridData && this.domain.titleOccupationGridData.length > 0) {
                if(this.domain.currentSelectedTitleOccupationRecord.rstatus == "A"){
                    if (!this.domain.isCreatingNewTitleOccupation) {
                        this.domain.titleOccupationGridData[this.domain.currentRecordIndex] = this.titleOccupationRecord;
                        this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
                    } else {
                        this.domain.titleOccupationGridData.push(this.titleOccupationRecord);
                        this.domain.currentRecordIndex = this.domain.titleOccupationGridData.length-1;
                        this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
                    }
                } 
                else {
                    this.domain.titleOccupationGridData.splice(this.domain.currentRecordIndex, 1);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedTitleOccupationRecord = {};
                }
            }
            else if (this.domain.titleOccupationGridData && this.titleOccupationRecord.rstatus == this.originalrStatus) {
                this.domain.titleOccupationGridData.push(this.titleOccupationRecord);
                this.domain.currentRecordIndex = this.domain.titleOccupationGridData.length-1;
                this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
            }
        

            // if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 0) {
            //     let rowIndex = this.domain.currentTitleOccupationGridResults.indexOf(this.domain.currentSelectedTitleOccupationRecord);
            //     if (rowIndex > -1) {
            //         if (this.titleOccupationRecord.rstatus == this.originalrStatus) {
            //             this.domain.currentTitleOccupationGridResults[rowIndex] = this.titleOccupationRecord;
            //         } else {
            //             this.domain.currentTitleOccupationGridResults.splice(rowIndex, 1);
            //         }
            //     } else if (this.titleOccupationRecord.rStatus == this.originalrStatus) {
            //         this.domain.currentTitleOccupationGridResults.push(this.titleOccupationRecord);
            //     }
            // } else if (this.domain.currentTitleOccupationGridResults && this.titleOccupationRecord.rstatus == this.originalrStatus) {
            //     this.domain.currentTitleOccupationGridResults.push(this.titleOccupationRecord);
            // }

            if (this.titleOccupationRecord.rstatus == 'I') {
                this.domain.currentSelectedTitleOccupationRecord = {};
                this.titleOccupationRecord = {};
                this.$state.go("app.codemaintenance.titleoccupation.titleoccupationlist");
            }
        // } else {
        //     if (this.titleOccupationRecord.rStatus == this.originalrStatus) {
        //         this.domain.titleOccupationGridData.push(this.titleOccupationRecord);
        //         this.domain.currentTitleOccupationGridResults.push(this.titleOccupationRecord);
        //     }
        // }

        this.domain.isCreatingNewTitleOccupation = false;
    }

    onRecordChange() {
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.isDataModified = true;
        this.domain.navigationDisabled = true;
        this.domain.saveDataDisable = false;
    }

    // enableOnSave() {
    //     this.domain.createNewDisable = false;
    //     this.domain.deleteDisable = false;
    //     this.domain.reactivateDisable = false;
    //     this.domain.isDataModified = false;
    //     this.domain.navigationDisabled = false;
    //     this.domain.saveDataDisable = true;
    // }
}

export default TitleOccupationDetailsController;
