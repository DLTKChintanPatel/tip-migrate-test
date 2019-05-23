// LINT_TAG 36BD0A0B3091AFFEA44E50FECC4F287EED11A2DA40F7ACB42AE6EA79D88B3DDC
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
        this.alwChkoutLtZeroList = [ 'N', 'M', 'P' ];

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
    }

    manageScreenAccess() {
        // this.screenIsViewOnly= false;
        // if(this.isNcTypeModuleViewOnly()){
        //     this.screenIsViewOnly = true;
        // }
    }
}

export default GtTypeActivationController;

