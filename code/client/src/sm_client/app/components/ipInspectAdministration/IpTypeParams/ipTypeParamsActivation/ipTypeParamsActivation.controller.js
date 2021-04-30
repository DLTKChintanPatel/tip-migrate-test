// LINT_TAG DBF2F4A51E624D9658B5DAFFABF59873D22AD8CC30A63CA07463077202634747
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

    ipTypeChanged() {
        this.domain.allowIpTypeValidation = true;
        this.dataChanged();
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}

export default IpTypeParamsActivationController;
