// LINT_TAG 81E7A1114B0604164FA6DAB503E971CB02AA0E422998D9FC44C7174AB1C6E6FF
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ContractToProgramRelationController extends ComponentController {
    constructor(name, dataService, contracttoprogramrelationdomain, contracttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = contracttoprogramrelationdomain;
        this.contracttoprogramrelationservice = contracttoprogramrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmContractToProgram953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmContractToProgram953.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getContractData(contractData, onClick) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "contract":     contractData.contract,
        };
        this.dataService.getContractProgramData(params)
            .then(data => {
                $log.info('contractProgramData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalContractProgramWarningModal').modal('show');
                } else {
                    if (data.data.contractProgramData) {
                        this.domain.contractProgramData = data.data.contractProgramData;
                    } else {
                        this.domain.contractProgramData = [];
                    }

                    if (onClick) {
                        this.navigateToProgramCodeRelTab();
                    } else {
                        this.Scope.$broadcast('CONTRACT_CHANGED');
                    }
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.contracttoprogramrelation.contracttoprogramrelationlist');
    }

    navigateToProgramCodeRelTab() {
        this.$state.go('app.contracttoprogramrelation.contracttoprogramrelationprogramcode');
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
export default ContractToProgramRelationController;