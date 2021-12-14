// LINT_TAG 51F18EF5D640F4553E943F1F3664929A7275E22F4F6B620B1AB7C767964D8AAC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class FactoryToDispositionRelationController extends ComponentController {
    constructor(name, dataService, factorytodispositionrelationdomain, factorytodispositionrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, factorytodispositionrelationdomain);
        this.domain = factorytodispositionrelationdomain;
        this.factorytodispositionrelationservice = factorytodispositionrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        if ( this.userData.menuAccessMap.NCfrmFactoryToDispCmnts199.accessType == "V" || !this.userData.menuAccessMap.NCfrmFactoryToDispCmnts199.accessType ) {
            this.domain.screenIsViewOnly = true;
        }
    }

    getFactoryData(factoryData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,
            "factoryCode":  this.domain.selectedFactory.factoryCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getFactoryDispCommentsData(params)
            .then(data => {
                $log.info('factoryDispositionData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalFactoryDispWarningModal').modal('show');
                } else {
                    if ( data.data.factoryDispositionData ) {
                        this.domain.factoryDispositionData = data.data.factoryDispositionData;
                    } else {
                        this.domain.factoryDispositionData = [];
                    }
                    if (onClick) {
                        this.navigateToResultTab();
                    } else {
                        this.Scope.$broadcast('FACTORY_CODE_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.factorytodispositionrelation.factorytodispositionrelationlist');
    }

    navigateToResultTab() {
        this.$state.go('app.factorytodispositionrelation.factorytodispositionrelationresult');
    }

    //navigation
    prevRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1 && this.domain.selectedFactoryIndex > 0) {
            this.domain.selectedFactoryIndex--;
            this.setRecord(this.domain.factoryList[this.domain.selectedFactoryIndex]);
        }
    }

    nextRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1 && this.domain.selectedFactoryIndex < this.domain.factoryList.length - 1) {
            this.domain.selectedFactoryIndex++;
            this.setRecord(this.domain.factoryList[this.domain.selectedFactoryIndex]);
        }
    }

    firstRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1) {
            this.domain.selectedFactoryIndex = 0;
            this.setRecord(this.domain.factoryList[this.domain.selectedFactoryIndex]);
        }
    }

    lastRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1) {
            this.domain.selectedFactoryIndex = this.domain.factoryList.length - 1;
            this.setRecord(this.domain.factoryList[this.domain.selectedFactoryIndex]);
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

    setRecord(record) {
        this.domain.selectedFactory = record;
        this.getFactoryData(this.domain.selectedFactory);
    }
}
export default FactoryToDispositionRelationController;