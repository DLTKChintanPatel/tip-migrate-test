// LINT_TAG 3259917691C2E99376FBA6FDD9A9FFD2C39F37D54FE61B81534B77DCEAB23BDC
'use strict';
import $log from 'hlog';
import ChangePriorityController from '../changePriority.controller';

class ChangePriorityQueryController extends ChangePriorityController {
    constructor(changePriorityQueryService, dataService, $state, changePriorityDomain, $stateParams, $q, $scope, $location, $timeout, changePriorityService, messageDialogBoxService) {
        super('changePriorityQuery', changePriorityQueryService, dataService, $state, changePriorityDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.changePriorityQueryService = changePriorityQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.changePriorityService = changePriorityService;
        this.domain = changePriorityDomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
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
            "changePriority":     this.domain.queryData.changePriority,
            "changePriorityDesc": this.domain.queryData.changePriorityDesc,
            "rStatus":               this.domain.active == true ? "A" : "I",
            "businessUnit":          this.userData.businessUnit
        };
        this.changePriorityQueryService.getChangePriorityList( params )
            .then( data => {
                $log.info( 'getChangePriorityList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.changePriorityRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default ChangePriorityQueryController;
