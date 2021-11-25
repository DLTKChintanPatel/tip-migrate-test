// LINT_TAG C934AEED904AF120858AED4D26AD1F6BB3FC52B26CC9A3A648EF1F24FDC4A4A1
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ContractToLocationRelationController extends ComponentController {
    constructor(name, dataService, contracttolocationrelationdomain, contracttolocationrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = contracttolocationrelationdomain;
        this.contracttolocationrelationservice = contracttolocationrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmContractToLocation953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmContractToLocation953.accessType == "V" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getContractData(contractData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? contractData.businessUnit : this.userData.businessUnit,
            "contract":     contractData.contract,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getContractLocationData(params)
            .then(data => {
                $log.info('contractLocationData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalContractLocationWarningModal').modal('show');
                } else {
                    if (data.data.contractLocationData) {
                        this.domain.contractLocationData = data.data.contractLocationData;
                    } else {
                        this.domain.contractLocationData = [];
                    }

                    if (onClick) {
                        this.navigateToLocationCodeRelTab();
                    } else {
                        this.Scope.$broadcast('CONTRACT_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.contracttolocationrelation.contracttolocationrelationlist');
    }

    navigateToLocationCodeRelTab() {
        this.$state.go('app.contracttolocationrelation.contracttolocationrelationlocationcode');
    }

    //navigation
    prevRecord() {
        if (this.domain.contractList && this.domain.contractList.length > 1 && this.domain.selectedContractIndex > 0) {
            this.domain.selectedContractIndex--;
            this.domain.selectedContract = this.domain.contractList[this.domain.selectedContractIndex];
            this.getContractData(this.domain.selectedContract);
        }
    }

    nextRecord() {
        if (this.domain.contractList && this.domain.contractList.length > 1 && this.domain.selectedContractIndex < this.domain.contractList.length - 1) {
            this.domain.selectedContractIndex++;
            this.domain.selectedContract = this.domain.contractList[this.domain.selectedContractIndex];
            this.getContractData(this.domain.selectedContract);
        }
    }

    firstRecord() {
        if (this.domain.contractList && this.domain.contractList.length > 1) {
            this.domain.selectedContractIndex = 0;
            this.domain.selectedContract = this.domain.contractList[this.domain.selectedContractIndex];
            this.getContractData(this.domain.selectedContract);
        }
    }

    lastRecord() {
        if (this.domain.contractList && this.domain.contractList.length > 1) {
            this.domain.selectedContractIndex = this.domain.contractList.length - 1;
            this.domain.selectedContract = this.domain.contractList[this.domain.selectedContractIndex];
            this.getContractData(this.domain.selectedContract);
        }
    }

    allowFirst() {
        let result = (this.domain.selectedContractIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedContractIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.contractList) {
            result = (this.domain.selectedContractIndex < (this.domain.contractList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.contractList) {
            result = (this.domain.selectedContractIndex < (this.domain.contractList.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }
}
export default ContractToLocationRelationController;