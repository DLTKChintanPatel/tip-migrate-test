// LINT_TAG 5E00CBC3CA858D270788878DC4BDE4D4383B7568B0EB6348BEC3E949F4003F74
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from '../ipGlobalParams.controller';

class IpGlobalParamsValidationController extends IpGlobalParamsController {
    constructor(ipGlobalParamsValidationService, dataService, $state, ipglobalparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipGlobalParamsValidation', dataService, ipglobalparamsdomain, ipGlobalParamsValidationService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ipglobalparamsdomain;
        this.ipGlobalParamsValidationService = ipGlobalParamsValidationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipGlobalParamsValidation tip:logout");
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
        
        this.validationTypeArray = ["O","L","V","N"];
        this.messageValidationArray = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE 
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE 
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });

    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
     }
  
}

export default IpGlobalParamsValidationController;
