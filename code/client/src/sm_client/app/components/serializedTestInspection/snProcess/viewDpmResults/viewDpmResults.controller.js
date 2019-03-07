// LINT_TAG 9FE49F8964F5E0E08C39C022EE312BD2F33610CD06E3C3C4C8017FCE62118668
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';

class ViewDpmResultsController extends ComponentController {
    constructor(name, dataService, viewdpmresultsdomain, viewdpmresultsservice, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = viewdpmresultsdomain;
        this.viewdpmresultsservice = viewdpmresultsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

        var self = this;


    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentViewDpmResultsRecordIndex > 0) {
            this.domain.currentViewDpmResultsRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentViewDpmResultsRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentViewDpmResultsRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentViewDpmResultsRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentViewDpmResultsRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentViewDpmResultsRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentViewDpmResultsRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentViewDpmResultsRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentViewDpmResultsRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.selectedListRow = record;
        this.Scope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.currentViewDpmResultsRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.currentViewDpmResultsRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

}
export default ViewDpmResultsController;
