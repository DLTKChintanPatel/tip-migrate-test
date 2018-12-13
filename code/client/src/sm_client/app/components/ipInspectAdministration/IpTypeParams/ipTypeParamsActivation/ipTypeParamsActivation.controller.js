// LINT_TAG 20E2D4EC18CADD3443067D6B58C162E102FE811554A271250FC69AEFA593C46B
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsActivationController extends IpTypeParamsController {
    constructor(ipTypeParamsActivationService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipTypeParamsActivation', dataService, iptypeparamsdomain, ipTypeParamsActivationService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsActivationService = ipTypeParamsActivationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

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
        

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.displayRevisedDate();
         });

        this.displayInspMenuItemsArray = ["N","I","C","B"]
        this.displayRevisedDate();
        setTimeout($("#typeCodeFld").focus(),500);

    }

    displayRevisedDate(){
        this.revisionDate = this.dataService.dateToFrmtDateDetailed(this.domain.selectedListRow? this.domain.selectedListRow.revisionDate: null)
    }

    cleanup ( eventType, event ) {
       return this.cleanupHandlerEvent ( eventType, event ) ;
    }
  
}

export default IpTypeParamsActivationController;
