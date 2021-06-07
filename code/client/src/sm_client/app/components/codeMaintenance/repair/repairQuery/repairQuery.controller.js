// LINT_TAG D38547B6F56A3DD7CE0B414AD689DC664249DAF6FE802D2947CF9C3CF425E4EE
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
        if (this.domain.deleteOrReactivateDataFinished == true) {
            this.showRecordsNotFoundWarning();
        }
    }

    showRecordsNotFoundWarning() {
        let warningMessage = this.getVariMessage('NO_RECORDS_FOUND_TRY_BROADENING_YOUR_SEARCH_BEFORE_CONTINUING');
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        this.domain.deleteOrReactivateDataFinished = false;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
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
