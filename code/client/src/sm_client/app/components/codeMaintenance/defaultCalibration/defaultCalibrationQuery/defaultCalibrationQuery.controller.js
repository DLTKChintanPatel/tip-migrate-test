// LINT_TAG D6ECCFA3506C25B9A34A2C581701CDAA55E68B08FD612F2AB767CAC2B88BA028
'use strict';
import $log from 'hlog';
import DefaultCalibrationController from '../defaultCalibration.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
//import { classificationCodeFindForm } from '../../../common/classificationCodeFindForm/classificationCodeFindForm.controller';

class DefaultCalibrationQueryController extends DefaultCalibrationController {
    constructor(defaultCalibrationService, dataService, defaultcalibrationdomain, $state, $stateParams, $q, $scope, $location, $timeout) {
        super('defaultCalibrationQuery', dataService, defaultcalibrationdomain, defaultCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout);
        this.defaultcalibrationdomain = defaultcalibrationdomain;
        this.defaultCalibrationService = defaultCalibrationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        if ($stateParams && $stateParams.accessType) {
            this.specificcalibrationdomain.accessType = $stateParams.accessType
        }
        this.skillLevelMRUValues = this.dataService.getMRUList("skillLevelMRU");
        this.defectLocationMRUValues = this.dataService.getMRUList("defectLocationMRU");
        this.defaultcalibrationdomain.deleteDisable = true;

        if (this.defaultcalibrationdomain.accessType != "E") {
            this.defaultcalibrationdomain.createNewDisable = true;
        }
        else {
            this.defaultcalibrationdomain.createNewDisable = false;
        }
        this.defaultcalibrationdomain.saveDataDisable = true;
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
        /* if (this.defaultcalibrationdomain.query.skillLevel) {
            this.dataService.addMRUEntry("skillLevelMRU", this.defaultcalibrationdomain.query.skillLevel);
        }
        if (this.defaultcalibrationdomain.query.defectLocation) {
            this.dataService.addMRUEntry("defectLocationMRU", this.defaultcalibrationdomain.query.defectLocation);
        }*/ 
        let params = {
            "businessUnit" : this.userData.businessUnit,
            "toolNum": this.userData.toolNum,
            "skillLevel": this.userData.skillLevel,
            "classification": this.userData.classification,
            "critCode": this.userData.critCode,
            "critDesc": this.userData.critDesc,
            "newArticle": this.userData.newArticle,
            "calArticle": this.userData.calArticle,
            "appliesToPmNewArticle": this.userData.appliesToPmNewArticle,
            "appliesToPmQuarterly": this.userData.appliesToPmQuarterly,
            "appliesToPmUses": this.userData.appliesToPmUses,
            "appliesToPmWeekly": this.userData.appliesToPmWeekly,
            "appliesToPmSemiAnnual": this.userData.appliesToPmSemiAnnual,
            "appliesToPmMonthly": this.userData.appliesToPmMonthly,
            "appliesToPmAnnual": this.userData.appliesToPmAnnual
        };
        this.specificCalibrationService.getSpecificCalibrationList(params).then(data => {
            if (data.message) {
                this.specificCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element('#specificCalibrationQueryWarningMess').modal('show');
            } else {
                this.defaultcalibrationdomain.clear();
                /*
                get the api key for calling the data ( gtSpecificCalibration )*/
                this.defaultcalibrationdomain.criteriaGridData = data.gtSpecificCalibration;
                for (let row of this.defaultcalibrationdomain.criteriaGridData) {
                    row.isInstTextRevised = 'F';
                    row.isReviewTextRevised = 'F';
                }
                this.defaultcalibrationdomain.newQueryExecuted = true;
                this.defaultcalibrationdomain.modifiedCritRecord = null;
                this.$state.go('app.defaultcalibration.defaultcalibrationlist');
            }
        });
    }

    queryClear() {
        this.defaultcalibrationdomain.query = {
            "toolNum": "",
            "skillLevel": "",
            "classification": "",
            "critCode": "",
            "critDesc": "",
            "newArticle": "",
            "calArticle": "",
            "appliesToPmNewArticle": undefined,
            "appliesToPmQuarterly": undefined,
            "appliesToPmUses": undefined,
            "appliesToPmWeekly": undefined,
            "appliesToPmSemiAnnual": undefined,
            "appliesToPmMonthly": undefined,
            "appliesToPmAnnual": undefined
        };
    }

    /** openSkillLevelFindForm */
    openSkillLevelFindForm() {
       angular.element('#skillLevelQuery').modal('show');
       openSkillLevelFindForm(this);
    }

    skillLevelFindFormGridClickOK(rowData){
        angular.element('#skillLevelQuery').modal('hide');
        this.queryData.skillLevel = rowData[0].skillLevel;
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

 

    clickWarningOk() {
    }
}

export default DefaultCalibrationQueryController;
