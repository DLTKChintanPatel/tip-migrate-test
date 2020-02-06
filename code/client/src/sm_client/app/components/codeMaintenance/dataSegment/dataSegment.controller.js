// LINT_TAG 5E9EC01A727C8A0A93BF4D49C9F6BE783D061F75474BA25CAB76159EE6EBEDBE
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../grid/grid.controller';

class DataSegmentController extends ComponentController {
    constructor ( name, dataService, datasegmentdomain, datasegmentservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = datasegmentdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dataSegmentService = datasegmentservice;
        this.vari = this.dataService.returnLanguage();

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
            if (this.domain.accessType != "E") {
                this.domain.viewOnly = true;
            }
        }

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    // save data
    saveData() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    cancelData() {
        this.segmentScope.$broadcast('CANCEL_DATA');
    }

    createNewSegment() {
        this.domain.elementType = "";
        this.domain.label = "";
        this.segmentScope.$broadcast('CREATE_SEGMENT');
    }

    deleteSegment() {
        this.segmentScope.$broadcast('DELETE_SEGMENT');
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedDataSegment = record;
        let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        let segmentType = segmentTypeList.find( x => x.id === record.elementType );
        this.domain.elementType = segmentType ? segmentType.name : record.elementType;
        //this.domain.elementType = record.elementType;
        this.domain.label = record.label;
        this.segmentScope.$broadcast('SEGMENT_RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }
}

export default DataSegmentController;
