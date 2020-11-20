// LINT_TAG EE7646194F424878835FA77D9C4F5FE7D2D5354ED66272C5576903E6006AE2EF
'use strict';
import $log from 'hlog';
import SpecificCalibrationController from '../specificCalibration.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openToolTypeFindForm } from '../../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
//import { classificationCodeFindForm } from '../../../common/classificationCodeFindForm/classificationCodeFindForm.controller';

class SpecificCalibrationQueryController extends SpecificCalibrationController {
    constructor(specificCalibrationService, dataService, specificcalibrationdomain, $state, $stateParams, $q, $scope, $location, $timeout) {
        super('specificCalibrationQuery', dataService, specificcalibrationdomain, specificCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout);
        this.specificcalibrationdomain = specificcalibrationdomain;
        this.specificCalibrationService = specificCalibrationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if ($stateParams && $stateParams.accessType) {
            this.specificcalibrationdomain.accessType = $stateParams.accessType;
        }
        this.skillLevelMRUValues = this.dataService.getMRUList("skillLevelMRU");
        this.defectLocationMRUValues = this.dataService.getMRUList("defectLocationMRU");
        this.specificcalibrationdomain.deleteDisable = true;

        if (this.specificcalibrationdomain.accessType != "E") {
            this.specificcalibrationdomain.createNewDisable = true;
        } else {
            this.specificcalibrationdomain.createNewDisable = false;
        }
        this.specificcalibrationdomain.saveDataDisable = true;
        this.domain.allowCopyWizardInCurrentScreen = false;
        this.updateButtons();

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
        this.domain.toolNum = "";
        /* if (this.specificcalibrationdomain.query.skillLevel) {
            this.dataService.addMRUEntry("skillLevelMRU", this.specificcalibrationdomain.query.skillLevel);
        }
        if (this.specificcalibrationdomain.query.defectLocation) {
            this.dataService.addMRUEntry("defectLocationMRU", this.specificcalibrationdomain.query.defectLocation);
        }*/
        this.domain.queryData = this.domain.queryData ? this.domain.queryData : {};
        let params = {
            "businessUnit":          this.userData.businessUnit,
            "toolNum":               this.domain.queryData.toolNum,
            "skillLevel":            this.domain.queryData.skillLevel,
            "classification":        this.domain.queryData.classification,
            "critCode":              this.domain.queryData.critCode,
            "critDesc":              this.domain.queryData.critDesc,
            "newArticle":            this.domain.queryData.newArticle == true ? 'T' : (this.domain.queryData.newArticle == false ? 'F' : this.domain.queryData.newArticle),
            "calArticle":            this.domain.queryData.calArticle == true ? 'T' : (this.domain.queryData.calArticle == false ? 'F' : this.domain.queryData.calArticle),
            "appliesToPmNewArticle": this.domain.queryData.appliesToPmNewArticle == true ? 'T' : (this.domain.queryData.appliesToPmNewArticle == false ? 'F' : this.domain.queryData.appliesToPmNewArticle),
            "appliesToPmQuarterly":  this.domain.queryData.appliesToPmQuarterly == true ? 'T' : (this.domain.queryData.appliesToPmQuarterly == false ? 'F' : this.domain.queryData.appliesToPmQuarterly),
            "appliesToPmUses":       this.domain.queryData.appliesToPmUses == true ? 'T' : (this.domain.queryData.appliesToPmUses == false ? 'F' : this.domain.queryData.appliesToPmUses),
            "appliesToPmWeekly":     this.domain.queryData.appliesToPmWeekly == true ? 'T' : (this.domain.queryData.appliesToPmWeekly == false ? 'F' : this.domain.queryData.appliesToPmWeekly),
            "appliesToPmSemiAnnual": this.domain.queryData.appliesToPmSemiAnnual == true ? 'T' : (this.domain.queryData.appliesToPmSemiAnnual == false ? 'F' : this.domain.queryData.appliesToPmSemiAnnual),
            "appliesToPmMonthly":    this.domain.queryData.appliesToPmMonthly == true ? 'T' : (this.domain.queryData.appliesToPmMonthly == false ? 'F' : this.domain.queryData.appliesToPmMonthly),
            "appliesToPmAnnual":     this.domain.queryData.appliesToPmAnnual == true ? 'T' : (this.domain.queryData.appliesToPmAnnual == false ? 'F' : this.domain.queryData.appliesToPmAnnual)
        };
        this.specificCalibrationService.getSpecificCalibrationList(params).then(data => {
            if (data.message) {
                this.specificCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element('#specificCalibrationQueryWarningMess').modal('show');
            } else {
                this.specificcalibrationdomain.clear();
                /*
                get the api key for calling the data ( gtSpecificCalibration )*/
                this.specificcalibrationdomain.criteriaGridData = data.gtCalCriteriaList;
                for (let row of this.specificcalibrationdomain.criteriaGridData) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.specificcalibrationdomain.newQueryExecuted = true;
                this.specificcalibrationdomain.modifiedCritRecord = null;
                this.$state.go('app.specificcalibration.specificcalibrationlist');
            }
        });
    }

    queryClear() {
        this.domain.queryData = {
            "toolNum":               "",
            "skillLevel":            "",
            "classification":        "",
            "critCode":              "",
            "critDesc":              "",
            "newArticle":            undefined,
            "calArticle":            undefined,
            "appliesToPmNewArticle": undefined,
            "appliesToPmQuarterly":  undefined,
            "appliesToPmUses":       undefined,
            "appliesToPmWeekly":     undefined,
            "appliesToPmSemiAnnual": undefined,
            "appliesToPmMonthly":    undefined,
            "appliesToPmAnnual":     undefined
        };
    }

    /** openSkillLevelFindForm */
    openSkillLevelFindForm() {
        angular.element('#skillLevelQuery').modal('show');
        openSkillLevelFindForm(this);
    }

    skillLevelFindFormGridClickOK(rowData) {
        angular.element('#skillLevelQuery').modal('hide');
        this.domain.queryData.skillLevel = rowData.skillLevel;
    }

    // /** classificationCodeFindForm */
    // classificationCodeFindForm() {
    //     angular.element('#classificationCodeQuery').modal('show');
    //     classificationCodeFindForm(this);
    //  }

    //  classificationCodeGridClickOK()(rowData){
    //      angular.element('#classificationCodeQuery').modal('hide');
    //      //this.queryData.skillLevel = rowData[0].skillLevel;
    //  }
    openToolTypeFindForm() {
        angular.element('#toolTypeFindFormQuery').modal('show');////
        openToolTypeFindForm(this);
    }
    toolTypeFindFormGridClickOK(res) {
        angular.element('#toolTypeFindFormQuery').modal('hide');
        this.domain.toolNum = res.toolNum;
    }

    clickWarningOk() {
    }

    openAssetFindFormQuery() {
        angular.element("#assetNumberQuery").modal("show");
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        openAssetNumberFindForm(this, false, gtData, null);
    }

    assetNumberFindFormGridClickOK(dataList) {
        angular.element('#assetNumberQuery').modal('hide');
        if (dataList.length > 0) {
            this.domain.queryData.toolNum = dataList[0].toolNum;
        }
    }
}

export default SpecificCalibrationQueryController;
