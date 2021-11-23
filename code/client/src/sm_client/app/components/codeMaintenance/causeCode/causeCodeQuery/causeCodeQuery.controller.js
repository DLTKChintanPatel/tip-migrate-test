// LINT_TAG 5017101002DB36B7EDFCACAE2EDEE9520B2643B5A71D03F2FB2FEA6229364455
'use strict';
import $log from 'hlog';
import CauseCodeController from '../causeCode.controller';

class CauseCodeQueryController extends CauseCodeController {
    constructor(causeCodeQueryService, dataService, $state, causecodedomain, $stateParams, $q, $scope, $location, $timeout, causecodeservice, messageDialogBoxService) {
        super(causeCodeQueryService, dataService, $state, causecodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.causeCodeQueryService = causeCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.causeCodeService = causecodeservice;
        this.domain = causecodedomain;
        this.domain.queryData.preventClosureIfUsed = "";

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.queryData.preventClosureIfUsed = "";
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "causeCodeQuery": {
                "causeCode":            this.domain.queryData.causeCode,
                "causeLongDesc":        this.domain.queryData.causeLongDesc,
                "chargeV":              this.domain.queryData.chargeV == true ? "T" : this.domain.queryData.chargeV == false ? "F" : null,
                "ncTrace":              this.domain.queryData.ncTrace == true ? "T" : this.domain.queryData.ncTrace == false ? "F" : null,
                "caTrace":              this.domain.queryData.caTrace == true ? "T" : this.domain.queryData.caTrace == false ? "F" : null,
                "ncTraceCauseScr":      this.domain.queryData.ncTraceCauseScr == true ? "T" : this.domain.queryData.ncTraceCauseScr == false ? "F" : null,
                "resetSkipLot":         this.domain.queryData.resetSkipLot == true ? "T" : this.domain.queryData.resetSkipLot == false ? "F" : null,
                "chTrace":              this.domain.queryData.chTrace == true ? "T" : this.domain.queryData.chTrace == false ? "F" : null,
                "appliesToSampling":    this.domain.queryData.appliesToSampling == true ? "T" : this.domain.queryData.appliesToSampling == false ? "F" : null,
                "preventClosureIfUsed": this.domain.queryData.preventClosureIfUsed,
                "appliesToFracas":      this.domain.queryData.appliesToFracas == true ? "T" : this.domain.queryData.appliesToFracas == false ? "F" : null,
                "appliesToSpr":         null,
                "allowPortalView":      this.domain.queryData.allowPortalView == true ? "T" : this.domain.queryData.allowPortalView == false ? "F" : null,
                "updateSkipLotWca":     this.domain.queryData.updateSkipLotWca == true ? "T" : this.domain.queryData.updateSkipLotWca == false ? "F" : null,
                "updateSkipLotWcl":     this.domain.queryData.updateSkipLotWcl == true ? "T" : this.domain.queryData.updateSkipLotWcl == false ? "F" : null,
                "updateSkipLotCls":     this.domain.queryData.updateSkipLotCls == true ? "T" : this.domain.queryData.updateSkipLotCls == false ? "F" : null,
                "costpointDisposition": this.domain.queryData.costpointDisposition,
            },
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.dataService.getCauseCodeList( params )
            .then( data => {
                $log.info( 'causeCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.causeRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }

    costpointChange(value) {
        if (value == "C") {
            if (this.domain.queryData.costpointDispositionC == true) {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = true;
                this.domain.queryData.costpointDisposition = "C";
            } else {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = null;
            }
        }

        if (value == "P") {
            if (this.domain.queryData.costpointDispositionP == true) {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = true;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = "P";
            } else {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = null;
            }
        }

        if (value == "R") {
            if (this.domain.queryData.costpointDispositionR == true) {
                this.domain.queryData.costpointDispositionR = true;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = "R";
            } else {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = null;
            }
        }
    }
}

export default CauseCodeQueryController;
