// LINT_TAG 164D1DEFC1AFD5105EDD5A19A2B6A05A6C2D173ADBE85BB69E67BA2D9A811CDB
'use strict';
import $log from 'hlog';
import TmPersonnelMasterController from '../tmPersonnelMaster.controller';

class TmPersonnelMasterQueryController extends TmPersonnelMasterController {
    constructor ( tmPersonnelMasterQueryService, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'tmPersonnelMasterQuery', dataService, tmpersonnelmasterdomain, tmPersonnelMasterQueryService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmPersonnelMasterQueryService = tmPersonnelMasterQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmpersonnelmasterdomain;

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
        let params = {};
        //let params = angular.copy(this.domain.queryData);
        params.RStatus =  this.domain.active == true ? "A" : "I";
        params.businessUnit = this.userData.businessUnit;
        this.listPersonnelMaster( params )
            .then( data => {
                $log.info( 'listLocationCodes: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessLocationCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.tmPersonnelDTO;
                    this.domain.originalGridData.forEach(item => {
                        item.deptNum = lodash.upperCase(item.deptNum);
                    });
                    if (this.domain.originalGridData) {
                        for (var i = 0; i < this.domain.originalGridData.size; i++) {
                            this.domain.originalGridData[i].dateHired = this.frmtDateToDate( this.domain.originalGridData[i].dateHired );
                            this.domain.originalGridData[i].plannedEndDate = this.frmtDateToDate( this.domain.originalGridData[i].plannedEndDate );
                            this.domain.originalGridData[i].dateAssessed = this.frmtDateToDate( this.domain.originalGridData[i].dateAssessed );
                            this.domain.originalGridData[i].nextAssessmentDate = this.frmtDateToDate( this.domain.originalGridData[i].nextAssessmentDate );
                            this.domain.originalGridData[i].dateModified = this.frmtDateToDate( this.domain.originalGridData[i].dateModified );
                        }
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listPersonnelMaster( params ) {
        return this.dataService.getPersonnelMasterList(params).then(result => result.data);
    }
}

export default TmPersonnelMasterQueryController;
