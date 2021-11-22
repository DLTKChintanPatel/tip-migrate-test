// LINT_TAG F92C7E08046F31495196AD4DA6D15E21D5BA42701CD61B5B985E472453AFBD64
'use strict';
import $log from 'hlog';
import CriteriaStatusController from '../criteriaStatus.controller';

class CriteriaStatusQueryController extends CriteriaStatusController {
    constructor(criteriaStatusQueryService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, criteriaStatusService, messageDialogBoxService) {
        super("criteriaStatusQuery", criteriaStatusService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.criteriaStatusQueryService = criteriaStatusQueryService;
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
        item.appliesToAm = item.appliesToAmValue == null ? null : (item.appliesToAmValue == true ? 'T' : 'F');
        item.appliesToGt = item.appliesToGtValue == null ? null : (item.appliesToGtValue == true ? 'T' : 'F');
        item.appliesToIp = item.appliesToIpValue == null ? null : (item.appliesToIpValue == true ? 'T' : 'F');
        item.appliesToRi = item.appliesToRiValue == null ? null : (item.appliesToRiValue == true ? 'T' : 'F');
        item.amComplete = item.amCompleteValue == null ? null : (item.amCompleteValue == true ? 'T' : 'F');
        item.gtComplete = item.gtCompleteValue == null ? null : (item.gtCompleteValue == true ? 'T' : 'F');
        item.ipComplete = item.ipCompleteValue == null ? null : (item.ipCompleteValue == true ? 'T' : 'F');
        item.riComplete = item.riCompleteValue == null ? null : (item.riCompleteValue == true ? 'T' : 'F');
        item.excludeCriteriaReportsAm = item.excludeCriteriaReportsAmValue == null ? null : (item.excludeCriteriaReportsAmValue == true ? 'T' : 'F');
        item.excludeCriteriaReportsGt = item.excludeCriteriaReportsGtValue == null ? null : (item.excludeCriteriaReportsGtValue == true ? 'T' : 'F');
        item.excludeCriteriaReportsIp = item.excludeCriteriaReportsIpValue == null ? null : (item.excludeCriteriaReportsIpValue == true ? 'T' : 'F');
        item.excludeCriteriaReportsRi = item.excludeCriteriaReportsRiValue == null ? null : (item.excludeCriteriaReportsRiValue == true ? 'T' : 'F');
        item.suppressCriteriaMeasureIp = item.suppressCriteriaMeasureIpValue == null ? null : (item.suppressCriteriaMeasureIpValue == true ? 'T' : 'F');
        item.suppressCriteriaMeasureRi = item.suppressCriteriaMeasureRiValue == null ? null : (item.suppressCriteriaMeasureRiValue == true ? 'T' : 'F');
        item.suppressCriteriaMeasureAm = item.suppressCriteriaMeasureAmValue == null ? null : (item.suppressCriteriaMeasureAmValue == true ? 'T' : 'F');
        item.suppressCriteriaMeasureGt = item.suppressCriteriaMeasureGtValue == null ? null : (item.suppressCriteriaMeasureGtValue == true ? 'T' : 'F');
    }

    queryData() {
        $log.info( 'queryData' );
        this.convertDataForQuery(this.domain.queryData);
        let params = {
            "criteriaStatus": this.domain.queryData,
            "rStatus":        this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "queryLbu":       this.domain.queryData.usingChildren
        };
        this.criteriaStatusQueryService.getCriteriaStatusList( params )
            .then( data => {
                $log.info( 'criteriaStatusList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.criteriaStatusList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.criteriastatus.criteriastatuslist');
                }
            } );
    }
}

export default CriteriaStatusQueryController;
