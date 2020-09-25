// LINT_TAG D42CEFF04EFCF17FD9F8A9665C4C8CA2735459DCD9AB9111FB2FBC678CE3E234
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class FactoryToDefectRelationController extends ComponentController {
    constructor(name, dataService, factorytodefectrelationdomain, factorytodefectrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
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
            "businessUnit": this.userData.businessUnit,
            "factoryCode":  FactoryData.factoryCode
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
        if (this.domain.factoryCodeList && this.domain.factoryCodeList.length > 1 && this.domain.selectedFactoryIndex > 0) {
            this.domain.selectedFactoryIndex--;
            this.domain.selectedFactory = this.domain.factoryCodeList[this.domain.selectedFactoryIndex];
            this.getFactoryData(this.domain.selectedFactory);
        }
    }

    nextRecord() {
        if (this.domain.factoryCodeList && this.domain.factoryCodeList.length > 1 && this.domain.selectedFactoryIndex < this.domain.factoryCodeList.length - 1) {
            this.domain.selectedFactoryIndex++;
            this.domain.selectedFactory = this.domain.factoryCodeList[this.domain.selectedFactoryIndex];
            this.getFactoryData(this.domain.selectedFactory);
        }
    }

    firstRecord() {
        if (this.domain.factoryCodeList && this.domain.factoryCodeList.length > 1) {
            this.domain.selectedFactoryIndex = 0;
            this.domain.selectedFactory = this.domain.factoryCodeList[this.domain.selectedFactoryIndex];
            this.getFactoryData(this.domain.selectedFactory);
        }
    }

    lastRecord() {
        if (this.domain.factoryCodeList && this.domain.factoryCodeList.length > 1) {
            this.domain.selectedFactoryIndex = this.domain.factoryCodeList.length - 1;
            this.domain.selectedFactory = this.domain.factoryCodeList[this.domain.selectedFactoryIndex];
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
        if (this.domain.factoryCodeList) {
            result = (this.domain.selectedFactoryIndex < (this.domain.factoryCodeList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.factoryCodeList) {
            result = (this.domain.selectedFactoryIndex < (this.domain.factoryCodeList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default FactoryToDefectRelationController;