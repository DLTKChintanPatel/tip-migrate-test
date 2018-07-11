'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
// import GridController from '../grid/grid.controller';
// import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
// import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

class SpecificCriteriaController extends ComponentController {
    constructor ( name, dataService, specificcriteriadomain, specificcriteriaservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = specificcriteriadomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.specificCriteriaService = specificcriteriaservice;
        this.vari = this.dataService.returnLanguage();
        this.specificcriteriadomain = specificcriteriadomain

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

    }

    setRecord(record, scope){
        this.specificcriteriadomain.selectedListRow = record;
        this.critCodeScope.$broadcast('CRIT_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        $log.info( 'prevRecord');
        if (this.specificcriteriadomain.currentGridResults && this.specificcriteriadomain.currentGridResults.length > 1 && this.specificcriteriadomain.currentCritRecordIndex > 0) {
            this.specificcriteriadomain.currentCritRecordIndex--;
            this.setRecord(this.specificcriteriadomain.currentGridResults[this.specificcriteriadomain.currentCritRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        $log.info( 'nextRecord');
        if (this.specificcriteriadomain.currentGridResults && this.specificcriteriadomain.currentGridResults.length > 1 && this.specificcriteriadomain.currentCritRecordIndex < this.specificcriteriadomain.currentGridResults.length - 1) {
            this.specificcriteriadomain.currentCritRecordIndex++;
            this.setRecord(this.specificcriteriadomain.currentGridResults[this.specificcriteriadomain.currentCritRecordIndex], this.Scope);
        }

    }

    firstRecord() {
        $log.info( 'firstRecord');
        if (this.specificcriteriadomain.currentGridResults && this.specificcriteriadomain.currentGridResults.length > 1) {
            this.specificcriteriadomain.currentCritRecordIndex = 0;
            this.setRecord(this.specificcriteriadomain.currentGridResults[this.specificcriteriadomain.currentCritRecordIndex], this.Scope);
        }

    }

    lastRecord() {
        $log.info( 'lastRecord');
        if (this.specificcriteriadomain.currentGridResults && this.specificcriteriadomain.currentGridResults.length > 1) {
            this.specificcriteriadomain.currentCritRecordIndex = this.specificcriteriadomain.currentGridResults.length - 1;
            this.setRecord(this.specificcriteriadomain.currentGridResults[this.specificcriteriadomain.currentCritRecordIndex], this.Scope);
        };
    }

}

export default SpecificCriteriaController;
