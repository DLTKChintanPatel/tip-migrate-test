// LINT_TAG C73AB721748A2A754DFC3D9109281F086386460A3D71FC6273CA3EE2F14E9A99
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class DefectToFactoryRelationController extends ComponentController {
    constructor(name, dataService, defecttofactoryrelationdomain, defecttofactoryrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, defecttofactoryrelationdomain);
        this.domain = defecttofactoryrelationdomain;
        this.defecttofactoryrelationservice = defecttofactoryrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmDefectToFactory953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmDefectToFactory953.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getDefectData(defectData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? defectData.businessUnit : this.userData.businessUnit,
            "defectCode":   defectData.defectCode,
            "queryLbu":     this.domain.usingChildren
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
        this.domain.selectedDefectIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.selectedDefectIndex]);
    }

    nextRecord() {
        this.domain.selectedDefectIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.selectedDefectIndex]);
    }

    firstRecord() {
        this.domain.selectedDefectIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.selectedDefectIndex]);
    }

    lastRecord() {
        this.domain.selectedDefectIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.selectedDefectIndex]);
    }

    setRecord(record) {
        this.domain.selectedDefect = record;
        this.getDefectData(this.domain.selectedDefect);
    }

    allowPrev () {
        return this.domain.gridDataResults && !this.domain.recordEdited && this.domain.selectedDefectIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && !this.domain.recordEdited && this.domain.selectedDefectIndex < this.domain.gridDataResults.length - 1;
    }
}
export default DefectToFactoryRelationController;