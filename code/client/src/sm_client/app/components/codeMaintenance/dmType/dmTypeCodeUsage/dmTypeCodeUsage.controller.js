// LINT_TAG 60960F8243CEBADFCFC13C7BA9858BE69C45CB328B91A71E1C6C22FADC1BDD2
'use strict';
import $log from 'hlog';
import DmTypeController from '../dmType.controller';

class DmTypeCodeUsageController extends DmTypeController {
    constructor(dmTypeCodeUsageService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTypeCodeUsage', dataService, dmtypedomain, dmTypeCodeUsageService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeCodeUsageService = dmTypeCodeUsageService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );
    }

    manageScreenAccess() {
        this.screenIsViewOnly = this.domain.screenIsViewOnly;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.screenIsViewOnly = true;
            this.gridCanEdit = !this.screenIsViewOnly;
        }
    }

    useSerialFromSnEdit(val) {
        this.domain.setEditedNcType('useSerialFromSn', val);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('forceSerialUse', 'F');
        }
    }
    allowConfigUpdateRrEdit(val) {
        this.domain.setEditedNcType('allowConfigUpdateRr', this.domain.ncType.allowConfigUpdateRR);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('allowConfigUpdateNew', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWd', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWcl', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWo', 'F');
        }
    }

    usingCaTraceEdit(val) {
        this.domain.setEditedNcType('usingCaTrace', val);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('pventClsWOpnCa', 'F');
            this.domain.setNcTypeAndEditedType('enablePartCostEvaluation', 'F');
            this.enablePartCostEvaluationFalseExtend();
        }
    }

    enablePartCostEvaluationEdit(val) {
        this.domain.setEditedNcType('enablePartCostEvaluation', val);
        if (val == 'F') {
            this.enablePartCostEvaluationFalseExtend();
        }
    }

    enablePartCostEvaluationFalseExtend() {
        this.domain.setNcTypeAndEditedType('useTypeToCaTypeRel', 'F');
        this.domain.setNcTypeAndEditedType('partCost', null);
        this.domain.setNcTypeAndEditedType('pieceCostUsed', 'TP');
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
                    angular.element( '#typeCodeUsageWarningMess' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default DmTypeCodeUsageController;

