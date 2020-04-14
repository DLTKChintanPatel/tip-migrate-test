// LINT_TAG F8613AED6A21981D9A8CCBADD1B6672D55BA1F875A124DF2BABD6D69AA9691FE
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsDefaultController extends IpTypeParamsController {
    constructor(ipTypeParamsDefaultService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsDefault', dataService, iptypeparamsdomain, ipTypeParamsDefaultService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsDefaultService = ipTypeParamsDefaultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsDefault tip:logout");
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
        
        // this.defaultInspTypeArray = ["","L","F","R","E"];
        this.defaultInspTypeArray = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'L',
            "name": this.vari[0].INSP_LOT_BY_LOT
        }, {
            "id":   'F',
            "name": this.vari[0].INSP_FIRST_ARTICLE
        }, {
            "id":   'R',
            "name": this.vari[0].INSP_REWORK
        }, {
            "id":   'E',
            "name": this.vari[0].INSP_ENGINEERING
        } ];
        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });

    }

    cleanup ( eventType, event ) {
       return this.cleanupHandlerEvent ( eventType, event ) ;
    }
  
}

export default IpTypeParamsDefaultController;
