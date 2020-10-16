// LINT_TAG 7DEC41157265DFB11F3CD44807DA561F23AA5CEC91460476F09CF3766384DCEF
'use strict';
import $log from 'hlog';
import gtTypeController from '../gtType.controller';

class gtTypeCalibrationController extends gtTypeController {
    constructor(gtTypeCalibrationService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('gtTypeCalibration', dataService, gttypedomain, gtTypeCalibrationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeCalibrationService = gtTypeCalibrationService;
        // this.validationTypes = [ 'T', 'C', 'D' ];
        this.validationTypes = [ {
            "id":   'T',
            "name": 'Today'
        }, {
            "id":   'C',
            "name": 'Current Calibration/PM Due Date'
        }, {
            "id":   'D',
            "name": 'Date Completed'
        } ];
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        //this.cdbOptions = ['C','D','B'];
        this.cdbOptions = [ {
            "id":   'I',
            "name": 'Inspections'
        }, {
            "id":   'T',
            "name": 'Transaction'
        }, {
            "id":   'B',
            "name": 'Both'
        } ];
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        this.loadCommentData();

        let self = this;
        if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.manageScreenAccess();
            self.loadCommentData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.manageScreenAccess();
            self.loadCommentData();
        } );

        $scope.$on( 'SAVE_DATA_GT_TYPE', function ( event, arg ) {
            self.manageScreenAccess();
            self.loadCommentData();
        } );
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isGTTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    loadCommentData () {
        $('#certRepMemo').attr('contenteditable', !this.screenIsViewOnly);
        let gtType = this.domain.gtType;
        if (gtType && gtType.certReportMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         gtType.certReportMtsn,
                "businessUnit": gtType.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        gtType.certReportText = data.data.text;
                        gtType.certReportTextEdited = false;
                    } );
            } else {
                gtType.certReportText = "";
                gtType.certReportTextEdited = false;
            }
        } else {
            gtType.certReportText = "";
            gtType.certReportTextEdited = false;
        }
    }

    commentTextUpdated() {
        $log.info("commentTextUpdated");
        //certReportText
        this.domain.gtType.certReportTextEdited = true;
        this.domain.setRecordEdited();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#calibrationWarningMess' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default gtTypeCalibrationController;