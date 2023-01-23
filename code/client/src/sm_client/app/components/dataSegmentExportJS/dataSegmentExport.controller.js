// LINT_TAG BA7781146A2C44E6D5E65635567F561C142F921C43565B72D2D731AFD1A12C8F
'use strict';
import $log from 'hlog';
import ComponentController from './../components.controller';

class DataSegmentExportController extends ComponentController {
    constructor ( name, dataService, dataSegmentExportDomain, dataSegmentExportService, $state, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = dataSegmentExportDomain;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dataSegmentExportService = dataSegmentExportService;
        this.vari = this.dataService.returnLanguage();
        let self = this;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', ( ) => {
            $log.info("DataSegmentExportController tip:logout");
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

        this.validateUnAuthorizedAccess('SFEfrmSfeDataSegmentExport858', 'NOT_AUTHORIZED');
    }

    
    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.dataSegmentExportListGridDataResult[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.dataSegmentExportListGridDataResult[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.dataSegmentExportListGridDataResult[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.dataSegmentExportListGridData.length - 1;
        this.setRecord(this.domain.dataSegmentExportListGridDataResult[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.dataSegmentExportListGridDataResult && this.domain.dataSegmentExportListGridDataResult.length > 1 && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.dataSegmentExportListGridDataResult && this.domain.dataSegmentExportListGridDataResult.length > 1 && this.domain.currentRecordIndex < ( this.domain.dataSegmentExportListGridDataResult.length - 1 );
    }
}

export default DataSegmentExportController;