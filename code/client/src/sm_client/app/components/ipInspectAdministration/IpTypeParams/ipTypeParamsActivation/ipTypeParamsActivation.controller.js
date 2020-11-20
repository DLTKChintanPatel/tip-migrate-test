// LINT_TAG 83ED16328C55AA27A0AD383E4E783E303845720010A2CDA5C068B92A7CD6E9AB
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsActivationController extends IpTypeParamsController {
    constructor(ipTypeParamsActivationService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsActivation', dataService, iptypeparamsdomain, ipTypeParamsActivationService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsActivationService = ipTypeParamsActivationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsActivation tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.displayRevisedDate();
        });

        this.displayInspMenuItemsArray = [
            { "id": "N", "name": "None" },
            { "id": "I", "name": "IP History" },
            { "id": "C", "name": "NC History" },
            { "id": "B", "name": "Both" }
        ];
        this.displayRevisedDate();
        setTimeout($("#typeCodeFld").focus(), 500);
    }

    displayRevisedDate() {
        this.revisionDate = this.dataService.dateToFrmtDateDetailed(this.domain.selectedListRow ? this.domain.selectedListRow.revisionDate : null);
    }

    validateIpTypeExist() {
        if (!this.domain.savingRecord) {
            if (this.domain.selectedListRow.typeCode == null || this.domain.selectedListRow.typeCode.trim() == "") {
                this.scope.$broadcast('PREVENT_ADDING_EMPTY_INSPECTION_TYPE');
            } else {
                if (this.domain.allowIpTypeValidation && this.domain.selectedListRow.ipTypePk == 0) {
                    let params = {
                        "businessUnit": this.userData.businessUnit,
                        "typeCode":     this.domain.selectedListRow.typeCode
                    };
                    this.ipTypeParamsActivationService.validateIpTypeExist(params).then(data =>{
                        if (data.message) {
                            if (data.message == "ACTIVE_IP_TYPE_EXISTS") {
                                this.warningMessage = this.vari[0].ACTIVE_IP_TYPE_EXISTS;
                                angular.element("#ipTypeParamsActivationWarningModal").modal("show");
                                this.domain.allowIpTypeValidation = false;
                            } else if (data.message == "INACTIVE_IP_TYPE_EXISTS") {
                                this.warningYesNoMessage =  this.vari[0].INACTIVE_IP_TYPE_EXISTS;
                                angular.element("#ipTypeParamsActivationYesNoWarningModal").modal("show");
                                this.inactiveIpType = data.ipTypeRecord;
                                this.actiSoftWarningMessageClickYes = this.setInActiveRecord;
                            // this.domain.allowIpTypeValidation = false;
                            }
                        }
                    });
                }
            }
        }
    }

    setInActiveRecord() {
        this.domain.selectedListRow = this.inactiveIpType;
        this.domain.selectedListRow.rstatus = "A";
        this.domain.selectedListRow.ipTypePk = 0;
        this.domain.isReactivating = true;
        this.domain.allowIpTypeValidation = false;
    }

    ipTypeChanged() {
        this.domain.allowIpTypeValidation = true;
        this.dataChanged();
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}

export default IpTypeParamsActivationController;
