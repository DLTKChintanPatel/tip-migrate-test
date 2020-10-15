// LINT_TAG 9FD081614AEF832D7EAC81155CB7248C2471B4D5C7A29635F2655E506DA140CD
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class ncTypeSetupActivationAutoAssignController extends ncTypeSetupController {
    constructor(ncTypeSetupActivationAutoAssignService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupActivationAutoAssign', dataService, nctypesetupdomain, ncTypeSetupActivationAutoAssignService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupActivationAutoAssignService = ncTypeSetupActivationAutoAssignService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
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
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    autoAssignAuthorSprEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorSpr', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltSupvr', '');
            this.domain.setNcTypeAndEditedType('dfltSupvrCc', '');
        }
    }
    autoAssignBuyerSprEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerSpr', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltSupvr', '');
            this.domain.setNcTypeAndEditedType('dfltSupvrCc', '');
        }
    }
    autoAssignPlannerSprEdit(val) {
        this.domain.setEditedNcType('autoAssignPlannerSpr', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltSupvr', '');
            this.domain.setNcTypeAndEditedType('dfltSupvrCc', '');
        }
    }

    autoAssignAuthorWcaEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorWca', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWca', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcaCc', '');
        }
    }
    autoAssignBuyerWcaEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerWca', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWca', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcaCc', '');
        }
    }
    autoAssignPlannerWcaEdit(val) {
        this.domain.setEditedNcType('autoAssignPlannerWca', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWca', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcaCc', '');
        }
    }

    autoAssignAuthorWpdEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorWpd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpdCc', '');
        }
    }
    autoAssignBuyerWpdEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerWpd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpdCc', '');
        }
    }
    autoAssignPlannerWpdEdit(val) {
        this.domain.setEditedNcType('autoAssignPlannerWpd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpdCc', '');
        }
    }

    autoAssignAuthorWdEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorWd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWdCc', '');
        }
    }
    autoAssignBuyerWdEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerWd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWdCc', '');
        }
    }
    autoAssignPlannerWdEdit(val) {
        this.domain.setEditedNcType('autoAssignPlannerWd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWdCc', '');
        }
    }

    autoAssignAuthorWclEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorWcl', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
        }
    }
    autoAssignBuyerWclEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerWcl', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
        }
    }
    autoAssignPlannerWclEdit(val) {
        this.domain.setEditedNcType('autoAssignPlanner', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
        }
    }
    autoAssignTaskplanWclEdit(val) {
        this.domain.setEditedNcType('autoAssignTaskplan', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
        } if (val == 'F') {
            this.domain.autoAssignTaskplanWclEdit();
        }
    }

    loginIdFindFormModalOpen(field) {
        this.findFormField = field;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(fieldValue) {
        angular.element('#loginIdQuery').modal('hide');
        if (fieldValue[0].loginId != '') {
            this.domain.setNcTypeAndEditedType(this.findFormField, fieldValue[0].loginId);
        }
    }

    validateLoginId(field) {
        if (this.domain.ncType[field]) {
            let params = {
                "loginId": this.domain.ncType[field],
            };
            this.dataService.validateAssignToData(params, true).then(result => {
                if (result.data.message) {
                    this.warningMessage = this.getVariMessage(result.data.message);
                    angular.element('#invalidLoginIdWarningMess').modal('show');
                    this.domain.ncType[field] = angular.copy(this.domain.originalNcType[field]);
                }
            });
        }
    }

    openReassignFindForm(field) {
        this.findFormField = field;
        openPersonApprovalGroupModal(this, "NC_TYPE_FIELD", false, false);
    }

    approvalGroupFindFormGridClickOK(newAssignee) {
        if (newAssignee != "") {
            this.domain.setNcTypeAndEditedType(this.findFormField, newAssignee);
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
                    angular.element( '#generalAutoAssignWarningMess' ).modal( 'show' );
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

export default ncTypeSetupActivationAutoAssignController;
