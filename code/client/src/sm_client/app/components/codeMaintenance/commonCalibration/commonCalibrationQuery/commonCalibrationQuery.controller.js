// LINT_TAG 5EC0796E73CF5A4E0ACBB61E2A96CEDFF18DE4FD699496DB59F7558E755CD8C4
'use strict';
import $log from 'hlog';
import CommonCalibrationController from '../commonCalibration.controller';
import { openInspectionSkillLevelFindForm } from '../../../common/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.controller';
class CommonCalibrationQueryController extends CommonCalibrationController {
    constructor(commonCalibrationService, dataService, commoncalibrationdomain, $state, $stateParams, $q, $scope, $location, $timeout) {
        super('commonCalibrationQuery', dataService, commoncalibrationdomain, commonCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout);

        this.commoncalibrationdomain = commoncalibrationdomain;
        this.commonCalibrationService = commonCalibrationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if ($stateParams && $stateParams.accessType) {
            this.commoncalibrationdomain.accessType = $stateParams.accessType
        }
        this.dataService = dataService;
        this.skillLevelMRUValues = this.dataService.getMRUList("skillLevelMRU");
        this.defectLocationMRUValues = this.dataService.getMRUList("defectLocationMRU");
        this.commoncalibrationdomain.deleteDisable = true;
        if (this.commoncalibrationdomain.accessType != "E") {
            this.commoncalibrationdomain.createNewDisable = true;
        }
        else {
            this.commoncalibrationdomain.createNewDisable = false;
        }
        this.commoncalibrationdomain.saveDataDisable = true;
        this.updateButtons();

        this.critStatusArray = ["", "N", "W", "A"];

        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("comminCrit tip:logout");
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
    }

    activate() {
        super.activate();
    }

    queryOk() {
        // if (this.commoncalibrationdomain.query.skillLevel) {
        //     this.dataService.addMRUEntry("skillLevelMRU", this.commoncalibrationdomain.query.skillLevel);
        // }
        // if (this.commoncalibrationdomain.query.defectLocation) {
        //     this.dataService.addMRUEntry("defectLocationMRU", this.commoncalibrationdomain.query.defectLocation);
        // }
        let params = {
            "businessUnit": this.userData.businessUnit,
            "critCode": this.commoncalibrationdomain.query.critCode,
            "skillLevel": this.commoncalibrationdomain.query.skillLevel,
            "critDesc": this.commoncalibrationdomain.query.critDesc,
            "classification": this.commoncalibrationdomain.query.classification,
            "newArticle": this.commoncalibrationdomain.query.newArticle == true ? 'T' : (this.commoncalibrationdomain.query.newArticle == false ? 'F' : this.commoncalibrationdomain.query.newArticle),
            "calArticle": this.commoncalibrationdomain.query.calArticle == true ? 'T' : (this.commoncalibrationdomain.query.calArticle == false ? 'F' : this.commoncalibrationdomain.query.calArticle),
            "appliesToPmNewArticle": this.commoncalibrationdomain.query.appliesToPmNewArticle == true ? 'T' : (this.commoncalibrationdomain.query.appliesToPmNewArticle == false ? 'F' : this.commoncalibrationdomain.query.appliesToPmNewArticle),
            "appliesToPmQuarterly": this.commoncalibrationdomain.query.appliesToPmQuarterly == true ? 'T' : (this.commoncalibrationdomain.query.appliesToPmQuarterly == false ? 'F' : this.commoncalibrationdomain.query.appliesToPmQuarterly),
            "appliesToPmUses": this.commoncalibrationdomain.query.appliesToPmUses == true ? 'T' : (this.commoncalibrationdomain.query.appliesToPmUses == false ? 'F' : this.commoncalibrationdomain.query.appliesToPmUses),
            "appliesToPmWeekly": this.commoncalibrationdomain.query.appliesToPmWeekly == true ? 'T' : (this.commoncalibrationdomain.query.appliesToPmWeekly == false ? 'F' : this.commoncalibrationdomain.query.appliesToPmWeekly),
            "appliesToPmSemiAnnual": this.commoncalibrationdomain.query.appliesToPmSemiAnnual == true ? 'T' : (this.commoncalibrationdomain.query.appliesToPmSemiAnnual == false ? 'F' : this.commoncalibrationdomain.query.appliesToPmSemiAnnual),
            "appliesToPmIntervals": this.commoncalibrationdomain.query.appliesToPmIntervals == true ? 'T' : (this.commoncalibrationdomain.query.appliesToPmIntervals == false ? 'F' : this.commoncalibrationdomain.query.appliesToPmIntervals),
            "appliesToPmMonthly": this.commoncalibrationdomain.query.appliesToPmMonthly == true ? 'T' : (this.commoncalibrationdomain.query.appliesToPmMonthly == false ? 'F' : this.commoncalibrationdomain.query.appliesToPmMonthly),
            "appliesToPmAnnual": this.commoncalibrationdomain.query.appliesToPmAnnual == true ? 'T' : (this.commoncalibrationdomain.query.appliesToPmAnnual == false ? 'F' : this.commoncalibrationdomain.query.appliesToPmAnnual),
        };
        this.dataService.getCommonCalibration(params).then(data => {
            if (data.message) {
                this.commonCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element('#commonCalibrationQueryWarningMess').modal('show');
            } else {
                this.commoncalibrationdomain.clear();
                this.commoncalibrationdomain.criteriaGridData = data.data.gtCommCritList;
                // for (let row of this.commoncalibrationdomain.criteriaGridData) {
                //     row.isInstTextRevised = 'F';
                //     row.isReviewTextRevised = 'F';
                // }
                // this.commoncalibrationdomain.newQueryExecuted = true;
                // this.commoncalibrationdomain.modifiedCritRecord = null;
                this.$state.go('app.commoncalibration.commoncalibrationlist');
            }
        });
    }

    queryClear() {
        this.commoncalibrationdomain.query = {
            "critCode": "",
            "skillLevel": "",
            "critDesc": "",
            "classification": "",
            "newArticle": undefined,
            "calArticle": undefined,
            "appliesToPmNewArticle": undefined,
            "appliesToPmQuarterly": undefined,
            "appliesToPmUses": undefined,
            "appliesToPmWeekly": undefined,
            "appliesToPmSemiAnnual": undefined,
            "appliesToPmIntervals": undefined,
            "appliesToPmMonthly": undefined,
            "appliesToPmAnnual": undefined,
        };
        // this.commoncalibrationdomain.clear();
    }

    openSkillLevelFindForm() {
        openInspectionSkillLevelFindForm(this, "GT");
    }

    inspSkillLevelFindFormGridClickOK ( selectedRows ) {
        console.log(selectedRows);
        angular.element( "#inspSkillLevelQuery" ).modal( "hide" );
        this.commoncalibrationdomain.query.skillLevel =selectedRows[0].skillLevel;
        // //valid
        // if ( selectedRows ) {
        //     self = this;
        //     let isSkillLevelExist = false;
        //     let duplicateSkill = "";
        //     parentLoop: for ( let j = 0;j < selectedRows.length;j++ ) {
        //         childLoop: for ( let i = 0;i < this.operationCodeSkillRelationListData.length; i++ ) {
        //             if ( selectedRows[j].skillLevel == this.operationCodeSkillRelationListData[i].gOperationToSkill.skillLevel ) {
        //                 isSkillLevelExist = true;
        //                 duplicateSkill = selectedRows[j].skillLevel;
        //                 break parentLoop;
        //             }
        //         }
        //     }

        //     if ( isSkillLevelExist ) {
        //         this.warningMessage = "A duplicate Skill Level (" + duplicateSkill + ") already exists in the database. Please re-enter.";
        //         angular.element( "#operationCodeSkillRelationWarningModal" ).modal( "show" );
        //     } else {
        //         //save grid data
        //         for ( let i = 0;i < selectedRows.length;i++ ) {
        //             let opCodeToSkillRel = {
        //                 "skillLevel":          selectedRows[i].skillLevel,
        //                 "operationCode":       this.domain.currentSelectedOperationRecord.operationCode,
        //                 "businessUnit":        selectedRows[i].businessUnit,
        //                 "GOperationToSkillPk": 0
        //             };
        //             let desc = selectedRows[i].skillDesc;
        //             let element = {
        //                 "gOperationToSkill": opCodeToSkillRel,
        //                 "skillDesc":         desc
        //             };
        //             this.operationCodeSkillRelationListData.push( element );
        //         }
        //         this.isDataModified = true;
        //         this.domain.saveDataDisable = false;
        //     }
        // }
    }

    clickWarningOk() {
    }
}

export default CommonCalibrationQueryController;
