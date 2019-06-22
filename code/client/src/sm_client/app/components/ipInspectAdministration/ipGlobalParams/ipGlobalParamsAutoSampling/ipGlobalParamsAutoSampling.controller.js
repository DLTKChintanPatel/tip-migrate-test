// LINT_TAG 7D763569F5E83F6BB51C6FAE50B4996DC56AD8EE274126E3FBBC3625366AC115
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from '../ipGlobalParams.controller';

class IpGlobalParamsAutoSamplingController extends IpGlobalParamsController {
    constructor(ipGlobalParamsAutoSamplingService, dataService, $state, ipglobalparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipGlobalParamsAutoSampling', dataService, ipglobalparamsdomain, ipGlobalParamsAutoSamplingService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ipglobalparamsdomain;
        this.ipGlobalParamsAutoSamplingService = ipGlobalParamsAutoSamplingService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipGlobalParamsAutoSampling tip:logout");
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
        

        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });
        this.initMinorMajorSampLevelArray = ["","1916-I","1916-II","1916-III","1916-IV","1916-V","1916-VI","1916-VII","1916-R","1916-T"];
        this.initSampleLevelArray = ["Z14N","Z14R","Z14T"]
        this.loadScreenData();
    }

    loadScreenData(){
        this.autoSampRunDate = this.dataService.dateToFrmtDateDetailed(this.domain.selectedListRow.autoSampRunDate);
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
     }
  
}

export default IpGlobalParamsAutoSamplingController;
