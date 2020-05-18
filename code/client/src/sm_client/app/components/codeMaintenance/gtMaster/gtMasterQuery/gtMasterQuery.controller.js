// LINT_TAG 8A1C5B8CF0A31C281617C1249B67EDB98E35043C55541EAA3DD7E7AD5B249DA5
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';

class GTMasterQueryController extends GTMasterController {
    constructor(gtMasterQueryService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterQueryService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterQueryService = gtMasterQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            //category: this.domain.queryData.category,
            //categoryDesc: this.domain.queryData.categoryDesc,
            //status: this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,

        };
        this.listGTMaster( params )
            .then( data => {
                $log.info( 'listGTMaster: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtMasterResponseList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listGTMaster( params ) {
        return this.dataService.listGTMaster(params).then(result => result.data);
    }
    navToListTab() {
        this.$state.go('app.gtmaster.gtmastergridview');
    }
}

export default GTMasterQueryController;
