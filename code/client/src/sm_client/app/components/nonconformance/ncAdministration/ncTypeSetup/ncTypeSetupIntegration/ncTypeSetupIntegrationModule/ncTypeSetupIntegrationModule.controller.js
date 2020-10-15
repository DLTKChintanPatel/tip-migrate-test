// LINT_TAG B77DFA8FFD0F46EC415979797A2B4EE38A79DB43B9205A7B86B9D51A083B3288
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupIntegrationModuleController extends ncTypeSetupController {
    constructor(ncTypeSetupIntegrationModuleService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupIntegrationModule', dataService, nctypesetupdomain, ncTypeSetupIntegrationModuleService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupIntegrationModuleService = ncTypeSetupIntegrationModuleService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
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
        this.statusOptions = [ 'NEW', 'SPR', 'WCA', 'WPD', 'WD', 'WA', 'WCL' ];
        this.manageScreenAccess();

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

        if ($stateParams.focusId) {
            $timeout(() => {
                $(`#${$stateParams.focusId}`).focus();
            }, 0);
        }
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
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
                    angular.element( '#typeIntegrationWarningMess' ).modal( 'show' );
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

export default ncTypeSetupIntegrationModuleController;