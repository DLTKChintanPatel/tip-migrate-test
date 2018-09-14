// LINT_TAG 62088FB8BF961EA1AA2B8CEE9434FB8310FB9BEF6FC1E96B65DBFFC4A536DC8A
'use strict';
import $log from 'hlog';
import CauseCodeController from '../causeCode.controller'

class CauseCodeQueryController extends CauseCodeController {
    constructor(causeCodeQueryService, dataService, $state, causecodedomain, $stateParams, $q, $scope, $location, $timeout, causecodeservice) {
        super(causeCodeQueryService, dataService, $state, causecodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.causeCodeQueryService = causeCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.causeCodeService = causecodeservice;
        this.domain = causecodedomain;     

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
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
            causeCodeQuery: {
                causeCode: this.domain.queryData.causeCode,
                causeLongDesc: this.domain.queryData.causeLongDesc,
                chargeV: this.domain.queryData.chargeV ? this.domain.queryData.chargeV == true ? "T" : "F" : null,
                ncTrace: this.domain.queryData.ncTrace ? this.domain.queryData.ncTrace == true ? "T" : "F" : null,
                caTrace: this.domain.queryData.caTrace ? this.domain.queryData.caTrace == true ? "T" : "F" : null,
                ncTraceCauseScr: this.domain.queryData.ncTraceCauseScr ? this.domain.queryData.ncTraceCauseScr == true ? "T" : "F" : null,
                resetSkipLot: this.domain.queryData.resetSkipLot ? this.domain.queryData.resetSkipLot == true ? "T" : "F" : null,
                chTrace: this.domain.queryData.chTrace ? this.domain.queryData.chTrace == true ? "T" : "F" : null,
                appliesToSampling: this.domain.queryData.appliesToSampling ? this.domain.queryData.appliesToSampling == true ? "T" : "F" : null,
                preventClosureIfUsed: this.domain.queryData.preventClosureIfUsed,
                appliesToFracas: this.domain.queryData.appliesToFracas ? this.domain.queryData.appliesToFracas == true ? "T" : "F" : null,
                appliesToSpr: this.domain.queryData.appliesToSpr ? this.domain.queryData.appliesToSpr == true ? "T" : "F" : null,
                allowPortalView: this.domain.queryData.allowPortalView ? this.domain.queryData.allowPortalView == true ? "T" : "F" : null,
                updateSkipLotWca: this.domain.queryData.updateSkipLotWca ? this.domain.queryData.updateSkipLotWca == true ? "T" : "F" : null,
                updateSkipLotWcl: this.domain.queryData.updateSkipLotWcl ? this.domain.queryData.updateSkipLotWcl == true ? "T" : "F" : null,
                updateSkipLotCls: this.domain.queryData.updateSkipLotCls ? this.domain.queryData.updateSkipLotCls == true ? "T" : "F" : null,
                costpointDisposition: this.domain.queryData.costpointDisposition ? this.domain.queryData.costpointDisposition == true ? "T" : "F" : null,
            },
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getCauseCodeList( params )
            .then( data => {
                $log.info( 'causeCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.causeRecordList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
  
}

export default CauseCodeQueryController;
