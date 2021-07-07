// LINT_TAG 1B3FD9CBC0984FB247F62DFB2DFE5D9498848851E6809002FBC7A8955609DCE
'use strict';
import $log from 'hlog';
import RepairController from '../repair.controller';

class RepairQueryController extends RepairController {
    constructor(repairQueryService, dataService, $state, repairdomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, repairservice) {
        super(repairQueryService, dataService, $state, repairdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.fromState = $stateParams.fromState;
        this.repairQueryService = repairQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairService = repairservice;
        this.domain = repairdomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "repairCode":   this.domain.queryData.repairCode,
            "repairDesc":   this.domain.queryData.repairDesc,
            "status":       this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,

        };
        this.listRepair( params )
            .then( data => {
                $log.info( 'listRepair: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistRepairQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtRepairCdList;
                    this.domain.gridSettings = {};
                    this.domain.currentRecordIndex = -1;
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
