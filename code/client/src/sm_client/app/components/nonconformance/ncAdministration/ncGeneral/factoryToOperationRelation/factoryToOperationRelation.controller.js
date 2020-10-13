// LINT_TAG 3B4DCC0CDB4573E524DAA6C8115B9C36571FA724656D828D543F812396DE0D0B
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
            "businessUnit": this.userData.businessUnit,
            "factoryCode":  factoryData.factoryCode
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
        if (this.domain.factoryList && this.domain.factoryList.length > 1 && this.domain.selectedFactoryIndex > 0) {
            this.domain.selectedFactoryIndex--;
            this.domain.selectedFactory = this.domain.factoryList[this.domain.selectedFactoryIndex];
            this.getFactoryData(this.domain.selectedFactory);
        }
    }

    nextRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1 && this.domain.selectedFactoryIndex < this.domain.factoryList.length - 1) {
            this.domain.selectedFactoryIndex++;
            this.domain.selectedFactory = this.domain.factoryList[this.domain.selectedFactoryIndex];
            this.getFactoryData(this.domain.selectedFactory);
        }
    }

    firstRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1) {
            this.domain.selectedFactoryIndex = 0;
            this.domain.selectedFactory = this.domain.factoryList[this.domain.selectedFactoryIndex];
            this.getFactoryData(this.domain.selectedFactory);
        }
    }

    lastRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1) {
            this.domain.selectedFactoryIndex = this.domain.factoryList.length - 1;
            this.domain.selectedFactory = this.domain.factoryList[this.domain.selectedFactoryIndex];
            this.getFactoryData(this.domain.selectedFactory);
        }
    }

    allowFirst() {
        let result = (this.domain.selectedFactoryIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedFactoryIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.factoryList) {
            result = (this.domain.selectedFactoryIndex < (this.domain.factoryList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.factoryList) {
            result = (this.domain.selectedFactoryIndex < (this.domain.factoryList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default FactoryToOperationRelationController;