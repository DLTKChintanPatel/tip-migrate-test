// LINT_TAG F5A0FFE0F8D7743DC75B051500914C8F90F5E6247BC4972A4FB1731DD24E7706
'use strict';
import $log from 'hlog';
import ProcessCodeController from '../processCode.controller';

class ProcessCodeQueryController extends ProcessCodeController {
    constructor(processCodeQueryService, dataService, $state, processcodedomain, $stateParams, $q, $scope, $location, $timeout, processcodeservice, messageDialogBoxService) {
        super(processCodeQueryService, dataService, $state, processcodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.processCodeQueryService = processCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.processCodeService = processcodeservice;
        this.domain = processcodedomain;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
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
        $log.info('queryData');
        let params = {
            "processCode":       this.domain.queryData.processCode,
            "processDesc":       this.domain.queryData.processDesc,
            "appliesToAm":       this.domain.queryData.appliesToAm == true ? "T" : this.domain.queryData.appliesToAm == false ? "F" : null,
            "appliesToCa":       this.domain.queryData.appliesToCa == true ? "T" : this.domain.queryData.appliesToCa == false ? "F" : null,
            "appliesToIp":       this.domain.queryData.appliesToIp == true ? "T" : this.domain.queryData.appliesToIp == false ? "F" : null,
            "appliesToNcCreate": this.domain.queryData.appliesToNcCreate == true ? "T" : this.domain.queryData.appliesToNcCreate == false ? "F" : null,
            "appliesToNcIdent":  this.domain.queryData.appliesToNcIdent == true ? "T" : this.domain.queryData.appliesToNcIdent == false ? "F" : null,
            "appliesToSr":       this.domain.queryData.appliesToSr == true ? "T" : this.domain.queryData.appliesToSr == false ? "F" : null,
            "customerApproval":  this.domain.queryData.customerApproval,
            "processCategory":   this.domain.queryData.processCategory,
            "processIntS":       this.domain.queryData.processIntS,
            "processIntSRev":    this.domain.queryData.processIntSRev,
            "processSRev":       this.domain.queryData.processSRev,
            "processSpec":       this.domain.queryData.processSpec,
            "specialProcess":    this.domain.queryData.specialProcess,
            "rStatus":           this.domain.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit,
            "queryLbu":          this.domain.queryData.usingChildren
        };
        this.dataService.getProcessCodeList( params )
            .then( data => {
                $log.info( 'getProcessCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.processCodeList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default ProcessCodeQueryController;
