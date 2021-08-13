// LINT_TAG C115FE30A46D4BB206F2404D120314ED7F220273B7169523DA3BAE8E4F16D9BA
'use strict';
import $log from 'hlog';
import DmTypeController from '../dmType.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openNotificationTemplateFindForm } from "../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller";

class DmTypeActivationController extends DmTypeController {
    constructor(dmTypeActivationService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('dmTypeActivation', dataService, dmtypedomain, dmTypeActivationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.scope = $scope;
        this.dmTypeActivationService = dmTypeActivationService;
        this.frequencyNumberStatus = true;
        this.messageDialogBoxService = messageDialogBoxService;
        this.manageScreenAccess();
        this.loadHeaderList();
        this.frequencyTypeList = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'D',
            "name": 'Day'
        }, {
            "id":   'W',
            "name": 'Week'
        }, {
            "id":   'M',
            "name": 'Month'
        }, {
            "id":   'Y',
            "name": 'Year'
        } ];
        this.domain.validNotificationTemplate = true;
        this.allowTypeList = [ {
            "id":   '',
            "name": ''
        }, {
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

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('RECORD_CHANGED', function (event, arg) {
            self.manageScreenAccess();
        });

        $scope.$on('CANCEL_DATA', function (event, arg) {
            self.manageScreenAccess();
        });

        $scope.$on('SAVE_DATA', function (event, arg) {
            self.manageScreenAccess();
        });

        // $scope.$on('tip:logout', () => {
        //     $log.info("dmTypeIntegration tip:logout");
        //     self.removeOrAddListeners(false);
        //     var doLogout = self.cleanup("tip:logout");
        //     if (angular.isUndefined(doLogout)) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         self.logout(true);
        //     } else {
        //         self.springlogout();
        //     }
        // });

        this.loadData();
    }

    useSecuredFileSystemAccess () {
        return true; // this.vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS == 'TRUE';
    }

    lookupAssignedTo() {
        $log.info("lookupAssignedTo");
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.domain.dmType.autoAssignDocOwner = rows[0].loginId;
    }

    loadHeaderList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dmTypeActivationService.getDmProcessHeaderList(params).then( data => {
            $log.info("getDmProcessHeaderList result: ", data);
            if (data.message) {
                let warnMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.rptHeaderList = data.list;
            }
        });
    }

    loadData() {
        if (this.domain.dmType) {
            this.revisionDate = this.frmtDateToDate(this.domain.dmType.revisionDate);
        }
    }

    dataChanged() {
        console.log("changed");
    }

    frequencyNumberDisable() {

    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'DM');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.dmType.dmTypeExt.notiTempltReassigned = template.description;
            this.dataModified();
            this.validateNotificationTemplate(this.templateFindFormDataField);
        }
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isDMTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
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
                    angular.element( '#typeActivationWarningMess' ).modal( 'show' );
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

export default DmTypeActivationController;

