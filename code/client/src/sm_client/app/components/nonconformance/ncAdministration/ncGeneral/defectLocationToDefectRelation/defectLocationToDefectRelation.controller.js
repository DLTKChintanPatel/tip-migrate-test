// LINT_TAG 4EBDCD0E37A63A2CBA8F3D22B6FF0BD4749B8D28489B151DA1EE7F08A51D0877
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class DefectLocationToDefectRelationController extends ComponentController {
    constructor(name, dataService, defectlocationtodefectrelationdomain, defectlocationtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, defectlocationtodefectrelationdomain);
        this.domain = defectlocationtodefectrelationdomain;
        this.defectlocationtodefectrelationservice = defectlocationtodefectrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmDefectLocToDefect953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmDefectLocToDefect953.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getDefectLocationData(defectLocationData, onClick) {
        let params = {
            "businessUnit":   this.userData.businessUnit == this.userData.masterBusinessUnit ? defectLocationData.businessUnit : this.userData.businessUnit,
            "defectLocation": defectLocationData.defectLocation,
            "queryLbu":       this.domain.usingChildren
        };
        this.dataService.getDefectLocationDefectData(params)
            .then(data => {
                $log.info('defectLocationDefectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalDefectLocationWarningModal').modal('show');
                } else {
                    if (data.data.defectLocationDefectData) {
                        this.domain.defectLocationDefectData = data.data.defectLocationDefectData;
                    } else {
                        this.domain.defectLocationDefectData = [];
                    }

                    if (onClick) {
                        this.navigateToDefectCodeRelTab();
                    } else {
                        this.Scope.$broadcast('DEFECT_LOCATION_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.defectlocationtodefectrelation.defectlocationtodefectrelationlist');
    }

    navigateToDefectCodeRelTab() {
        this.$state.go('app.defectlocationtodefectrelation.defectlocationtodefectrelationdefectcode');
    }

    //navigation
    prevRecord() {
        if (this.domain.defectLocationList && this.domain.defectLocationList.length > 1 && this.domain.selecteDefectLocationIndex > 0) {
            this.domain.selecteDefectLocationIndex--;
            this.domain.selectedDefectLocation = this.domain.defectLocationList[this.domain.selecteDefectLocationIndex];
            this.getDefectLocationData(this.domain.selectedDefectLocation);
        }
    }

    nextRecord() {
        if (this.domain.defectLocationList && this.domain.defectLocationList.length > 1 && this.domain.selecteDefectLocationIndex < this.domain.defectLocationList.length - 1) {
            this.domain.selecteDefectLocationIndex++;
            this.domain.selectedDefectLocation = this.domain.defectLocationList[this.domain.selecteDefectLocationIndex];
            this.getDefectLocationData(this.domain.selectedDefectLocation);
        }
    }

    firstRecord() {
        if (this.domain.defectLocationList && this.domain.defectLocationList.length > 1) {
            this.domain.selecteDefectLocationIndex = 0;
            this.domain.selectedDefectLocation = this.domain.defectLocationList[this.domain.selecteDefectLocationIndex];
            this.getDefectLocationData(this.domain.selectedDefectLocation);
        }
    }

    lastRecord() {
        if (this.domain.defectLocationList && this.domain.defectLocationList.length > 1) {
            this.domain.selecteDefectLocationIndex = this.domain.defectLocationList.length - 1;
            this.domain.selectedDefectLocation = this.domain.defectLocationList[this.domain.selecteDefectLocationIndex];
            this.getDefectLocationData(this.domain.selectedDefectLocation);
        }
    }

    allowFirst() {
        let result = (this.domain.selecteDefectLocationIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selecteDefectLocationIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.defectLocationList) {
            result = (this.domain.selecteDefectLocationIndex < (this.domain.defectLocationList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.defectLocationList) {
            result = (this.domain.selecteDefectLocationIndex < (this.domain.defectLocationList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default DefectLocationToDefectRelationController;