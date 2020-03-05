// LINT_TAG D2CB6148DA4E7E7F6FD237FD55D9868924803554976EECA1844D1EEEC7534E65
'use strict';
import $log from 'hlog';
import GtTypeController from '../gtType.controller';

class GtTypeActivationController extends GtTypeController {
    constructor(gtTypeActivationService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('gtTypeActivation', dataService, gttypedomain, gtTypeActivationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeActivationService = gtTypeActivationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.gttypelistGridData;
        this.manageScreenAccess();
        this.alwChkoutLtZeroList = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        let self = this;
        if (this.domain.currentSelectedRecord) {// && this.domain.recordEdited == false) {
            //this.record.priority = (this.domain.currentSelectedRecord.priority).toString();
            //this.record.isDefault = this.domain.currentSelectedRecord.isDefault;
            // this.record = angular.copy(this.domain.currentSelectedRecord);
            // this.record.sendProgramNotification=this.domain.currentSelectedRecord.sendProgramNotification="T"?true:false;
            // this.record.autoSequenceToolnumbers=this.domain.currentSelectedRecord.autoSequenceToolnumbers="T"?true:false;
            // this.record.forceAutoSequenceUse=this.domain.currentSelectedRecord.forceAutoSequenceUse="T"?true:false;
            // if (this.domain.currentSelectedRecord.isDefault == "T")
            //     this.record.isDefault = this.domain.currentSelectedRecord.isDefault == "T" ? true : false;
            // else
            //     this.record.isDefault = this.domain.currentSelectedRecord.isDefault == true ? true : false;
        }
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "gtTypeIntegration tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'SAVE_DATA_GT_TYPE', function () {
            self.convertRadioButtonsNumberToString();
        } );

        $scope.$on( 'CANCEL_DATA', function () {
            self.convertRadioButtonsNumberToString();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            self.convertRadioButtonsNumberToString();
        } );

        this.convertRadioButtonsNumberToString();
    }

    manageScreenAccess() {
        // this.screenIsViewOnly= false;
        // if(this.isNcTypeModuleViewOnly()){
        //     this.screenIsViewOnly = true;
        // }
    }

    convertRadioButtonsNumberToString() {
        if (this.domain.gtType && !this.domain.gtType.maintScreen) {
            this.domain.gtType.maintScreen = 0;
        }
        if (this.domain.gtType && this.domain.gtType.maintScreen >= 0) {
            this.domain.gtType.maintScreen = this.domain.gtType.maintScreen.toString();
        }
    }
}

export default GtTypeActivationController;

