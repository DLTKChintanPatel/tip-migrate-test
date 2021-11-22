// LINT_TAG 731752FB43B766A4FB878EE2A755201B32A720E0CB6EF52FEB93A71E92747C2F
'use strict';
import $log from 'hlog';
import StandardTextController from '../standardText.controller';

class StandardTextQueryController extends StandardTextController {
    constructor(standardTextQueryService, dataService, $state, standardTextDomain, $stateParams, $q, $scope, $location, $timeout, standardTextService, messageDialogBoxService) {
        super("standardTextQuery", standardTextService, dataService, $state, standardTextDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.standardTextQueryService = standardTextQueryService;
        this.parentScope = $scope.$parent.$parent;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "active":        true,
            "usingChildren": false
        };
    }

    convertDataForQuery(item) {
        item.appliesToAmCriteria = item.appliesToAmCriteriaValue == null ? null : (item.appliesToAmCriteriaValue == true ? 'T' : 'F');
        item.appliesToAmResult = item.appliesToAmResultValue == null ? null : (item.appliesToAmResultValue == true ? 'T' : 'F');
        item.appliesToChProduct = item.appliesToChProductValue == null ? null : (item.appliesToChProductValue == true ? 'T' : 'F');
        item.appliesToChComplaint = item.appliesToChComplaintValue == null ? null : (item.appliesToChComplaintValue == true ? 'T' : 'F');
        item.appliesToChEval = item.appliesToChEvalValue == null ? null : (item.appliesToChEvalValue == true ? 'T' : 'F');
        item.appliesToChCause = item.appliesToChCauseValue == null ? null : (item.appliesToChCauseValue == true ? 'T' : 'F');
        item.appliesToChClose = item.appliesToChCloseValue == null ? null : (item.appliesToChCloseValue == true ? 'T' : 'F');
        item.appliesToGtCriteria = item.appliesToGtCriteriaValue == null ? null : (item.appliesToGtCriteriaValue == true ? 'T' : 'F');
        item.appliesToGtResult = item.appliesToGtResultValue == null ? null : (item.appliesToGtResultValue == true ? 'T' : 'F');
        item.appliesToSnTestInsp = item.appliesToSnTestInspValue == null ? null : (item.appliesToSnTestInspValue == true ? 'T' : 'F');
        item.appliesToIpCriteria = item.appliesToIpCriteriaValue == null ? null : (item.appliesToIpCriteriaValue == true ? 'T' : 'F');
        item.appliesToIpResult = item.appliesToIpResultValue == null ? null : (item.appliesToIpResultValue == true ? 'T' : 'F');
        item.appliesToIpFaiScope = item.appliesToIpFaiScopeValue == null ? null : (item.appliesToIpFaiScopeValue == true ? 'T' : 'F');
        item.appliesToRiCriteria = item.appliesToRiCriteriaValue == null ? null : (item.appliesToRiCriteriaValue == true ? 'T' : 'F');
        item.appliesToRiResult = item.appliesToRiResultValue == null ? null : (item.appliesToRiResultValue == true ? 'T' : 'F');
        item.appliesToCaDiscrepancy = item.appliesToCaDiscrepancyValue == null ? null : (item.appliesToCaDiscrepancyValue == true ? 'T' : 'F');
        item.appliesToCaCause = item.appliesToCaCauseValue == null ? null : (item.appliesToCaCauseValue == true ? 'T' : 'F');
        item.appliesToCaFollowup = item.appliesToCaFollowupValue == null ? null : (item.appliesToCaFollowupValue == true ? 'T' : 'F');
    }

    queryData() {
        $log.info( 'queryData' );
        this.convertDataForQuery(this.domain.queryData);
        let params = {
            "standardText": this.domain.queryData,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.standardTextQueryService.getStandardTextList( params )
            .then( data => {
                $log.info( 'standardTextList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.standardTextList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.originalGridDataResults = [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.standardtext.standardtextlist');
                }
            } );
    }
}

export default StandardTextQueryController;
