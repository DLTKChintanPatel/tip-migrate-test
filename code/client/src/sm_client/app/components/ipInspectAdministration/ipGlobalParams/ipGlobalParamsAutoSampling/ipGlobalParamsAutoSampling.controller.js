// LINT_TAG D16DF2BB101B592A897A9F3163B123EF61BC7C1B07A9EF42F6A30E74F623C0D6
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from '../ipGlobalParams.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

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
        this.loadScreenData();
    }

    loadScreenData(){
        this.autoSampRunDate = this.dataService.dateToFrmtDateDetailed(this.domain.selectedListRow.autoSampRunDate);
    }
  
}

export default IpGlobalParamsAutoSamplingController;
