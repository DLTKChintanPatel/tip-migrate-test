// LINT_TAG 3C04432F6AF3AE98AE49AB71193AFA774C5E206244EB3DD7B0656046B49F24FF
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';

class SnParamsTestInspectionController extends SnParamsController {
    constructor(snParamsTestInspectionService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsTestInspection', dataService, snparamsdomain, snParamsTestInspectionService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsTestInspectionService = snParamsTestInspectionService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsTestInspection tip:logout");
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
        
        // this.messageTypeArray = ["M","N","P"];
        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });

    }

    // cleanup ( eventType, event ) {
    //    return this.cleanupHandlerEvent ( eventType, event ) ;
    // }
  
}

export default SnParamsTestInspectionController;
