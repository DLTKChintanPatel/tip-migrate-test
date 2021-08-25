// LINT_TAG 3259917691C2E99376FBA6FDD9A9FFD2C39F37D54FE61B81534B77DCEAB23BDC
'use strict';
import $log from 'hlog';
import ChangeDispositionController from '../changeDisposition.controller';

class ChangeDispositionQueryController extends ChangeDispositionController {
    constructor(changeDispositionQueryService, dataService, $state, changeDispositionDomain, $stateParams, $q, $scope, $location, $timeout, changeDispositionService, messageDialogBoxService) {
        super('changeDispositionQuery', changeDispositionQueryService, dataService, $state, changeDispositionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.changeDispositionQueryService = changeDispositionQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.changeDispositionService = changeDispositionService;
        this.domain = changeDispositionDomain;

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
            "changeDisposition":     this.domain.queryData.changeDisposition,
            "changeDispositionDesc": this.domain.queryData.changeDispositionDesc,
            "rStatus":               this.domain.active == true ? "A" : "I",
            "businessUnit":          this.userData.businessUnit
        };
        this.changeDispositionQueryService.getChangeDispositionList( params )
            .then( data => {
                $log.info( 'getChangeDispositionList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.changeDispositionRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default ChangeDispositionQueryController;
