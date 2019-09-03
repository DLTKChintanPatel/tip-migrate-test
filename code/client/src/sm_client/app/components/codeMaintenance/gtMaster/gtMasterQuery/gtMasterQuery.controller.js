// LINT_TAG 1018D7375B0F755247E7CD08CCF11A2EE45DA9E45C36CB83971B954808A56B16
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';

class GTMasterQueryController extends GTMasterController {
    constructor(gtMasterQueryService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        super(gtMasterQueryService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile);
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
