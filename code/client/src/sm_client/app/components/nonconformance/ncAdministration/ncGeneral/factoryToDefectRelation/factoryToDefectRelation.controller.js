// LINT_TAG 59B86DBE654297FAA175DE05FE42D264A6F32E760A35A61AB9E4AAC61195EF13
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class FactoryToDefectRelationController extends ComponentController {
    constructor(name, dataService, factorytodefectrelationdomain, factorytodefectrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, factorytodefectrelationdomain);
        this.domain = factorytodefectrelationdomain;
        this.factorytodefectrelationservice = factorytodefectrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmFactoryToDefect953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmFactoryToDefect953.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getFactoryData(FactoryData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? FactoryData.businessUnit : this.userData.businessUnit,
            "factoryCode":  FactoryData.factoryCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getFactoryDefectData(params)
            .then(data => {
                $log.info('factoryCodeDefectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalFactoryDefectWarningModal').modal('show');
                } else {
                    if (data.data.factoryDefectData) {
                        this.domain.factoryCodeDefectData = data.data.factoryDefectData;
                    } else {
                        this.domain.factoryCodeDefectData = [];
                    }
                    if (onClick) {
                        this.navigateToDefectCodeRelTab();
                    } else {
                        this.Scope.$broadcast('FACTORY_CODE_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.factorytodefectrelation.factorytodefectrelationlist');
    }

    navigateToDefectCodeRelTab() {
        this.$state.go('app.factorytodefectrelation.factorytodefectrelationdefectcode');
    }

    //navigation
    prevRecord() {
        this.domain.selectedFactoryIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.selectedFactoryIndex]);
    }

    nextRecord() {
        this.domain.selectedFactoryIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.selectedFactoryIndex]);
    }

    firstRecord() {
        this.domain.selectedFactoryIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.selectedFactoryIndex]);
    }

    lastRecord() {
        this.domain.selectedFactoryIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.selectedFactoryIndex]);
    }

    setRecord(record) {
        this.domain.selectedFactory = record;
        this.getFactoryData(this.domain.selectedFactory);
    }

    allowPrev () {
        return this.domain.gridDataResults && !this.domain.recordEdited && this.domain.selectedFactoryIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && !this.domain.recordEdited && this.domain.selectedFactoryIndex < this.domain.gridDataResults.length - 1;
    }
}
export default FactoryToDefectRelationController;