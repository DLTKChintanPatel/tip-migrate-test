// LINT_TAG 411EDE66AE096C75C1799425AE69715786F677A815560F6738EF5A3906378DC5
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class FactoryToOperationRelationController extends ComponentController {
    constructor(name, dataService, factorytooperationrelationdomain, factorytooperationrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = factorytooperationrelationdomain;
        this.factorytooperationrelationservice = factorytooperationrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmFactoryToOperation953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmFactoryToOperation953.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getFactoryData(factoryData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? factoryData.businessUnit : this.userData.businessUnit,
            "factoryCode":  factoryData.factoryCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getFactoryOperationData(params)
            .then(data => {
                $log.info('factoryOperationData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalfactoryoperationWarningModal').modal('show');
                } else {
                    if ( data.data.factoryOperationData ) {
                        this.domain.factoryOperationData = data.data.factoryOperationData;
                    } else {
                        this.domain.factoryOperationData = [];
                    }
                    if (onClick) {
                        this.navigateToOperationCodeRelTab();
                    } else {
                        this.Scope.$broadcast('FACTORY_CODE_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.factorytooperationrelation.factorytooperationrelationlist');
    }

    navigateToOperationCodeRelTab() {
        this.$state.go('app.factorytooperationrelation.factorytooperationrelationoperationcode');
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
export default FactoryToOperationRelationController;