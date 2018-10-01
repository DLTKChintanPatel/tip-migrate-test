// LINT_TAG D70183616B212DE61B04B23C74BBDB83474C4E692C5C8A29126927E0EF658C0A
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class FactoryToDispositionRelationController extends ComponentController {
    constructor(name, dataService, factorytodispositionrelationdomain, factorytodispositionrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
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
            businessUnit: this.userData.businessUnit,
            factoryCode: factoryData.factoryCode,
        }
        this.dataService.getFactoryDispCommentsData(params)
            .then(data => {
                $log.info('factoryDispositionData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalFactoryDispWarningModal').modal('show');
                }
                else {
                    if( data.data.factoryDispositionData ){
                        this.domain.factoryDispositionData = data.data.factoryDispositionData;
                    }else{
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
            this.domain.selectedFactory = this.domain.factoryList[this.domain.selectedFactoryIndex]
            this.getFactoryData(this.domain.selectedFactory)
        }
    }

    nextRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1 && this.domain.selectedFactoryIndex < this.domain.factoryList.length - 1) {
            this.domain.selectedFactoryIndex++;
            this.domain.selectedFactory = this.domain.factoryList[this.domain.selectedFactoryIndex]
            this.getFactoryData(this.domain.selectedFactory)
        }

    }

    firstRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1) {
            this.domain.selectedFactoryIndex = 0;
            this.domain.selectedFactory = this.domain.factoryList[this.domain.selectedFactoryIndex]
            this.getFactoryData(this.domain.selectedFactory)
        }

    }

    lastRecord() {
        if (this.domain.factoryList && this.domain.factoryList.length > 1) {
            this.domain.selectedFactoryIndex = this.domain.factoryList.length - 1;
            this.domain.selectedFactory = this.domain.factoryList[this.domain.selectedFactoryIndex]
            this.getFactoryData(this.domain.selectedFactory)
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
export default FactoryToDispositionRelationController;