// LINT_TAG D18D6F65201E427DE6394DFEC74460C605F4ECEA48674D6595448CF7708BD848
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class DefectLocationToDefectRelationController extends ComponentController {
    constructor(name, dataService, defectlocationtodefectrelationdomain, defectlocationtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, defectlocationtodefectrelationdomain);
        this.domain = defectlocationtodefectrelationdomain;
        this.defectlocationtodefectrelationservice = defectlocationtodefectrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmDefectLocToDefect953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmDefectLocToDefect953.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getDefectLocationData(defectLocationData, onClick) {
        this.fetchDefectLocationToDefectRelationDataFromDb(defectLocationData).then(success => {
            if (success) {
                if (onClick) {
                    this.navigateToDefectCodeRelTab();
                } else {
                    this.Scope.$broadcast('DEFECT_LOCATION_CHANGED');
                }
            }
        });
    }

    fetchDefectLocationToDefectRelationDataFromDb(defectLocationData) {
        let deferred = this.$q.defer();
        if (this.objectIsEmpty(defectLocationData)) {
            this.domain.defectLocationDefectData = [];
            deferred.resolve(false);
        } else {
            let params = {
                "businessUnit":   this.userData.businessUnit == this.userData.masterBusinessUnit ? defectLocationData.businessUnit : this.userData.businessUnit,
                "defectLocation": defectLocationData.defectLocation,
                "queryLbu":       this.domain.usingChildren
            };
            this.dataService.getDefectLocationDefectData(params)
                .then(data => {
                    $log.info('defectLocationDefectData: ', data);
                    if (data.data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            deferred.resolve(false);
                        });
                    } else {
                        if (data.data.defectLocationDefectData) {
                            this.domain.defectLocationDefectData = data.data.defectLocationDefectData;
                        } else {
                            this.domain.defectLocationDefectData = [];
                        }
                        deferred.resolve(true);
                    }
                });
        }
        return deferred.promise;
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