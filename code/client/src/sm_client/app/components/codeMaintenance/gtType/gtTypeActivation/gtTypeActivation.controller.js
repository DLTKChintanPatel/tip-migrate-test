// LINT_TAG D8E174D0116900550775A45D1A70113EF12305BFF4BCE4E72CC71D0AAEC8264
'use strict';
import $log from 'hlog';
import GtTypeController from '../gtType.controller';
import { openNotificationTemplateFindForm } from '../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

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
    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'GT', this.domain.gtType.gtTypeExt.gtPrgNotifTemplt);
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.gtType.gtTypeExt[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }
}

export default GtTypeActivationController;

