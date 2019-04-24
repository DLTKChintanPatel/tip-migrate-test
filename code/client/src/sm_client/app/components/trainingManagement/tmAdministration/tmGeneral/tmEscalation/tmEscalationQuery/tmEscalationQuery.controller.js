// LINT_TAG B749C9AD1721357F5D8D67C7D76D40D8AA787617C8DFA4D280D49BE2BA8DEBE8
'use strict';
import $log from 'hlog';
import TmEscalationController from '../tmEscalation.controller'
import {openLoginIdFindForm} from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class TmEscalationQueryController extends TmEscalationController {
    constructor(tmEscalationQueryService, dataService, $state, tmEscalationDomain, $stateParams, $q, $scope, $location, $timeout, tmEscalationService, messageDialogBoxService) {
        super("tmEscalationQuery", tmEscalationService, dataService, $state, tmEscalationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.tmEscalationQueryService = tmEscalationQueryService;
        this.parentScope = $scope.$parent.$parent;
    }

    clearQuery(){
        $log.info('clearQuery');
        this.domain.queryData = {
        };
    }

    dateChanged(dateField) {
        if(this.domain.queryData.nextEscDateFrom && this.domain.queryData.nextEscDateTo && this.domain.queryData.nextEscDateFrom > this.domain.queryData.nextEscDateTo) {
            this.domain.queryData[dateField] = null;
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    queryData(){
        let params = {
            skillLevel: this.domain.queryData.skillLevel,
            loginid: this.domain.queryData.loginid,
            nextEscDateFrom: this.domain.queryData.nextEscDateFrom,
            nextEscDateTo: this.domain.queryData.nextEscDateTo,
            businessUnit: this.userData.businessUnit
        };
        this.tmEscalationQueryService.getTmEscalationList(params)
            .then( data => {
                $log.info('tmEscalationList: ', data);
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.escalationList.map(item => {
                        item.nextEscDateValue = this.dateToFrmtDateDetailed(item.nextEscDate);
                        item.nextEscDateObject = this.frmtDateToDate(item.nextEscDate);
                        return item;
                    })
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.tmescalation.tmescalationlist');
                }
            } );
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRows != null && selectedRows[0].loginId) {
            this.domain.queryData.loginid = selectedRows[0].loginId
        }
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }
}

export default TmEscalationQueryController;
