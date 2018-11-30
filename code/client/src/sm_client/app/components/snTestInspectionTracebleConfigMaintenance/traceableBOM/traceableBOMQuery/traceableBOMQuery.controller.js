// LINT_TAG AACE33E4FAC3754732A1702EF2D0398655C0838E6DB23D980E961E6024F817E2
'use strict';
import $log from 'hlog';
import TraceableBOMController from '../traceableBOM.controller';

class TraceableBOMQueryController extends TraceableBOMController {
	constructor ( traceableBOMQueryService, traceableBOMService, dataService, $state, traceablebomdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'traceableBOMQuery', traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout );
        let self = this;
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.traceableBOMService = traceableBOMService;
        this.traceableBOMQueryService = traceableBOMQueryService;
        this.userData = this.dataService.getUser().getUserData();

        $scope.$on( 'tip:logout', () => {
            $log.info( "traceableBOMQuery tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    performQuery() {
        const params = {
            ...this.domain.query,
            businessUnit: this.userData.businessUnit
        }

        return this.traceableBOMQueryService.getTraceableBOMList(params).then(data => {
            if (data.message) {
                // Show warning
            } else {
                if (data.snBOMUpperList) {
                    this.domain.traceableBOMUpperListGridData = data.snBOMUpperList;
                } else {
                    this.domain.traceableBOMUpperListGridData = [];
                }
                this.$state.go('app.traceablebom.traceablebomupperlist');
            }
        })
    }

    clear() {
        this.domain.query = {};
    }
}


export default TraceableBOMQueryController;
