// LINT_TAG A5A6E9D22F501E4243BBBC070C0979B963DF270E9465323C1E781592CEF21E35
'use strict';
import $log from 'hlog';
import DefectCodeController from '../defectCode.controller';

class DefectCodeQueryController extends DefectCodeController {
    constructor(defectCodeQueryService, dataService, $state, defectcodedomain, $stateParams, $q, $scope, $location, $timeout, defectcodeservice, messageDialogBoxService) {
        super(defectCodeQueryService, dataService, $state, defectcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.defectCodeQueryService = defectCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.defectCodeService = defectcodeservice;
        this.domain = defectcodedomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "defectCode":               this.domain.queryData.defectCode,
            "defLongDesc":              this.domain.queryData.defLongDesc,
            "businessUnit":             this.userData.businessUnit,
            "appliesToSpr":             null,
            "appliesToIp":              this.domain.queryData.appliesToIp ? this.domain.queryData.appliesToIp == true ? "T" : "F" : null,
            "appliesToCh":              this.domain.queryData.appliesToCh ? this.domain.queryData.appliesToCh == true ? "T" : "F" : null,
            "appliesToNc":              this.domain.queryData.appliesToNc ? this.domain.queryData.appliesToNc == true ? "T" : "F" : null,
            "appliesToFracas":          this.domain.queryData.appliesToFracas ? this.domain.queryData.appliesToFracas == true ? "T" : "F" : null,
            "excludeFromDpm":           this.domain.queryData.excludeFromDpm ? this.domain.queryData.excludeFromDpm == true ? "T" : "F" : null,
            "appliesToSn":              this.domain.queryData.appliesToSn ? this.domain.queryData.appliesToSn == true ? "T" : "F" : null,
            "forceFailChain":           this.domain.queryData.forceFailChain ? this.domain.queryData.forceFailChain == true ? "T" : "F" : null,
            "forceNcCreation":          this.domain.queryData.forceNcCreation ? this.domain.queryData.forceNcCreation == true ? "T" : "F" : null,
            "useForExcessiveRework":    this.domain.queryData.useForExcessiveRework ? this.domain.queryData.useForExcessiveRework == true ? "T" : "F" : null,
            "useForExcessiveDelidding": this.domain.queryData.useForExcessiveDelidding ? this.domain.queryData.useForExcessiveDelidding == true ? "T" : "F" : null,
            "forceCompDetails":         this.domain.queryData.forceCompDetails ? this.domain.queryData.forceCompDetails == true ? "T" : "F" : null,
            "componentDefect":          this.domain.queryData.componentDefect ? this.domain.queryData.componentDefect == true ? "T" : "F" : null,
            "assembly":                 this.domain.queryData.assembly ? this.domain.queryData.assembly == true ? "T" : "F" : null,
            "operErrorDefect":          this.domain.queryData.operErrorDefect ? this.domain.queryData.operErrorDefect == true ? "T" : "F" : null,
            "appliesToMtbfReporting":   this.domain.queryData.appliesToMtbfReporting ? this.domain.queryData.appliesToMtbfReporting == true ? "T" : "F" : null,
            "queryLbu":                 this.domain.queryData.usingChildren
        };
        this.dataService.getDefectCodesList( params )
            .then( data => {
                $log.info( 'getDefectCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.gDefectCodes;
                    this.domain.originalGridData.forEach(item => {
                        if (item.appliesToMtbfReporting != 'T' && item.appliesToMtbfReporting != 'F') {
                            item.appliesToMtbfReporting = 'F';
                        }
                    });
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default DefectCodeQueryController;
