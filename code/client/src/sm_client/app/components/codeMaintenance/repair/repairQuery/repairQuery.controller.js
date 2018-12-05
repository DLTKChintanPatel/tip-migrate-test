// LINT_TAG BADB0C4E198678FD9E61E3CB5253EACED397A4002FA3B9651B0F7438696908A8
'use strict';
import $log from 'hlog';
import RepairController from '../repair.controller'

class RepairQueryController extends RepairController {
    constructor(repairQueryService, dataService, $state, repairdomain, $stateParams, $q, $scope, $location, $timeout, repairservice) {
        super(repairQueryService, dataService, $state, repairdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairQueryService = repairQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairService = repairservice;
        this.domain = repairdomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    } 
    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            repairCode: this.domain.queryData.repairCode,
            repairDesc: this.domain.queryData.repairDesc,
            status: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            
        };
        this.listRepair( params )
            .then( data => {
                $log.info( 'listRepair: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistRepairQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtRepairCdList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listRepair( params ) {
        return this.dataService.listRepair(params).then(result => result.data);
    }
}

export default RepairQueryController;
