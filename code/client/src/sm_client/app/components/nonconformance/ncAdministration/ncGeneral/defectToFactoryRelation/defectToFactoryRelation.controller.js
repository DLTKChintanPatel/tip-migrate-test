// LINT_TAG B3357F43F6793B4D47B6C059CD4B5FCE5ED6543ED83CDDE5428F8B394648B2EA
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class DefectToFactoryRelationController extends ComponentController {
    constructor(name, dataService, defecttofactoryrelationdomain, defecttofactoryrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = defecttofactoryrelationdomain;
        this.defecttofactoryrelationservice = defecttofactoryrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if ( this.userData.menuAccessMap.MDfrmDefectToFactory953.accessType == "V" || !this.userData.menuAccessMap.MDfrmDefectToFactory953.accessType ) {
            this.domain.screenIsViewOnly = true;
        }
    }

    getDefectData(defectData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "defectCode":   defectData.defectCode
        };
        this.dataService.getDefectFactoryData(params)
            .then(data => {
                $log.info('defectFactoryData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalDefectFactoryWarningModal').modal('show');
                } else {
                    if (data.data.defectFactoryData) {
                        this.domain.defectFactoryData = data.data.defectFactoryData;                               
                    } else {
                        this.domain.defectFactoryData = [];
                    }
                    
                    if (onClick) {
                        this.navigateToFactoryCodeRelTab();
                    } else {
                        this.Scope.$broadcast('DEFECT_CODE_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.defecttofactoryrelation.defecttofactoryrelationlist');
    }

    navigateToFactoryCodeRelTab() {
        this.$state.go('app.defecttofactoryrelation.defecttofactoryrelationfactorycode');
    }
    
    //navigation
    prevRecord() {
        if (this.domain.defectList && this.domain.defectList.length > 1 && this.domain.selectedDefectIndex > 0) {
            this.domain.selectedDefectIndex--;
            this.domain.selectedDefect = this.domain.defectList[this.domain.selectedDefectIndex];
            this.getDefectData(this.domain.selectedDefect);
        }
    }

    nextRecord() {
        if (this.domain.defectList && this.domain.defectList.length > 1 && this.domain.selectedDefectIndex < this.domain.defectList.length - 1) {
            this.domain.selectedDefectIndex++;
            this.domain.selectedDefect = this.domain.defectList[this.domain.selectedDefectIndex];
            this.getDefectData(this.domain.selectedDefect);
        }
    }

    firstRecord() {
        if (this.domain.defectList && this.domain.defectList.length > 1) {
            this.domain.selectedDefectIndex = 0;
            this.domain.selectedDefect = this.domain.defectList[this.domain.selectedDefectIndex];
            this.getDefectData(this.domain.selectedDefect);
        }
    }

    lastRecord() {
        if (this.domain.defectList && this.domain.defectList.length > 1) {
            this.domain.selectedDefectIndex = this.domain.defectList.length - 1;
            this.domain.selectedDefect = this.domain.defectList[this.domain.selectedDefectIndex];
            this.getDefectData(this.domain.selectedDefect);
        }
    }

    allowFirst() {
        let result = (this.domain.selectedDefectIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedDefectIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.defectList) {
            result = (this.domain.selectedDefectIndex < (this.domain.defectList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.defectList) {
            result = (this.domain.selectedDefectIndex < (this.domain.defectList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default DefectToFactoryRelationController;