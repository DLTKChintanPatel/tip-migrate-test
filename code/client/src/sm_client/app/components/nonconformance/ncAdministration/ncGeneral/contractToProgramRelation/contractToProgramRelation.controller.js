// LINT_TAG 3B07500A39D77F97E2844E0C60BCC2E04DBBB278F45E1241E0BE6A0D5CDF60A4
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class ContractToProgramRelationController extends ComponentController {
    constructor(name, dataService, contracttoprogramrelationdomain, contracttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, contracttoprogramrelationdomain);
        this.domain = contracttoprogramrelationdomain;
        this.contracttoprogramrelationservice = contracttoprogramrelationservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmContractToProgram953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmContractToProgram953.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    getContractData(contractData, onClick) {
        this.fetchContractToProgramDataFromDb(contractData).then(success => {
            if (success) {
                if (onClick) {
                    this.navigateToProgramCodeRelTab();
                } else {
                    this.Scope.$broadcast('CONTRACT_CHANGED');
                }
            }
        });
    }

    fetchContractToProgramDataFromDb(contractData) {
        let deferred = this.$q.defer();
        if (this.objectIsEmpty(contractData)) {
            this.domain.contractProgramData = [];
            deferred.resolve(false);
        } else {
            let params = {
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedContract.businessUnit : this.userData.businessUnit,
                "contract":     contractData.contract,
                "queryLbu":     this.domain.usingChildren
            };
            this.dataService.getContractProgramData(params)
                .then(data => {
                    $log.info('contractProgramData: ', data);
                    if (data.data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            deferred.resolve(false);
                        });
                    } else {
                        if (data.data.contractProgramData) {
                            this.domain.contractProgramData = data.data.contractProgramData;
                        } else {
                            this.domain.contractProgramData = [];
                        }
                        deferred.resolve(true);
                    }
                });
        }
        return deferred.promise;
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