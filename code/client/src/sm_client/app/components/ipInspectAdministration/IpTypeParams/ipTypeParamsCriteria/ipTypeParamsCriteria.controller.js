// LINT_TAG A92FA32E39AF36799C30E03C13FB7D996424914010DD474351B2FBEF4303186B
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsCriteriaController extends IpTypeParamsController {
    constructor(ipTypeParamsCriteriaService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsCriteria', dataService, iptypeparamsdomain, ipTypeParamsCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsCriteriaService = ipTypeParamsCriteriaService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsCriteria tip:logout");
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

        this.specGrpOrdOptions = [ 1, 2, 3, 4, 5 ];
        this.pgrpGrpOrdOptions = [ 1, 2, 3, 4, 5 ];
        this.commGrpOrdOptions = [ 1, 2, 3, 4, 5 ];
        this.processGrpOrdOptions = [ 1, 2, 3, 4, 5 ];
        this.operationGrpOrdOptions = [ 1, 2, 3, 4, 5 ];

        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}

export default IpTypeParamsCriteriaController;
