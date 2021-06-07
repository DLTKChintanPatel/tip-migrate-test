// LINT_TAG EAD245FAF2BBE99BBB3A4726B0BFA8BD6DE3CBBCD4A362FC9A9CE8472014A37A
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
        this.domain.selectedFactoryIndex--;
        this.setRecord(this.domain.mapSourceGridData[this.domain.selectedFactoryIndex]);
        this.getFactoryData(this.domain.selectedFactory);
    }

    nextRecord() {
        this.domain.selectedFactoryIndex++;
        this.setRecord(this.domain.mapSourceGridData[this.domain.selectedFactoryIndex]);
        this.getFactoryData(this.domain.selectedFactory);
    }

    firstRecord() {
        this.domain.selectedFactoryIndex = 0;
        this.setRecord(this.domain.mapSourceGridData[this.domain.selectedFactoryIndex]);
        this.getFactoryData(this.domain.selectedFactory);
    }

    lastRecord() {
        this.domain.selectedFactoryIndex = this.domain.mapSourceGridData.length - 1;
        this.setRecord(this.domain.mapSourceGridData[this.domain.selectedFactoryIndex]);
        this.getFactoryData(this.domain.selectedFactory);
    }

    setRecord(record) {
        this.domain.selectedFactory = record;
    }

    allowPrev () {
        return this.domain.mapSourceGridData && !this.domain.recordEdited && this.domain.selectedFactoryIndex > 0;
    }
    // TO-Do Confirm the real behavior !

    allowNext () {
        return this.domain.mapSourceGridData && !this.domain.recordEdited && this.domain.selectedFactoryIndex < this.domain.mapSourceGridData.length - 1;
    }
}
export default FactoryToDefectRelationController;