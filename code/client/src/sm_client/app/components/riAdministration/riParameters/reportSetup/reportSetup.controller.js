// LINT_TAG 5D07F77D984439B6DB0EA5569C54A1BE88872C579EFFA9BDBFCFFE15EAA1DD23
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
class ReportSetupController extends RiParametersController {
    constructor(reportSetupService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("reportSetup", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.reportSetupService = reportSetupService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;
        this.timeout = $timeout;

        let self = this;

        $scope.$on('RI_SETUP_LOADED', () => {
            // TODO:
        });

        this.pageHeaderLoading = false;
        this.setContentEditableAttributes();
        let pageHeader = document.getElementById('riSetupPageHeader');
        pageHeader.addEventListener('input', () => {
            this.updateRIParamsPageHeaderText();
        });
        this.pageFooterLoading = false;
        let pageFooter = document.getElementById('riSetupPageFooter');
        pageFooter.addEventListener('input', () => {
            this.updateRIParamsPageFooterText();
        });

        this.loadMemoFields();
        this.scope.$on('CANCEL_RI_PARAMETERS_CHANGES',()=>{
            this.setContentEditableAttributes();
            this.loadMemoFields();
        });
        this.scope.$on('SAVE_RI_PARAMETERS_CHANGES', () => {
            this.setContentEditableAttributes();
            this.loadMemoFields();
        });
    }

    setContentEditableAttributes() {
        $('#riSetupPageFooter').attr('contenteditable', !this.isFieldDisabled());
        $('#riSetupPageHeader').attr('contenteditable', !this.isFieldDisabled());
    }

    setPageHeaderElement() {
        this.pageHeaderLoading = true;
        $('#riSetupPageHeader').html(this.domain.currentSelectedRevision.pageHeaderText);
        this.timeout(() => {
            this.pageHeaderLoading = false;
        }, 300);
    }

    loadMemoFields() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRevision)) {
            if (!this.domain.currentSelectedRevision.pageHeaderTextUpdated) {
                this.loadPageHeaderMemo().then(() => {
                    this.setPageHeaderElement();
                });
            } else {
                this.setPageHeaderElement();
            }
            if (!this.domain.currentSelectedRevision.pageFooterTextUpdated) {
                this.loadPageFooterMemo().then(() => {
                    this.setPageFooterElement();
                });
            } else {
                this.setPageFooterElement();
            }
        } else {
            $('#riSetupPageHeader').html('');
            $('#riSetupPageFooter').html('');
        }
    }

    updateRIParamsPageHeaderText() {
        if (!this.pageHeaderLoading && $('#riSetupPageHeader').html() != this.domain.currentSelectedRevision.pageHeaderText) {
            this.domain.currentSelectedRevision.pageHeaderTextUpdated = true;
            this.domain.currentSelectedRevision.pageHeaderText = $('#riSetupPageHeader').html();
        }
    }

    setPageFooterElement() {
        this.pageFooterLoading = true;
        $('#riSetupPageFooter').html(this.domain.currentSelectedRevision.pageFooterText);
        this.timeout(() => {
            this.pageFooterLoading = false;
        }, 300);
    }

    updateRIParamsPageFooterText() {
        if (!this.pageFooterLoading && $('#riSetupPageFooter').html() != this.domain.currentSelectedRevision.pageFooterText) {
            this.domain.currentSelectedRevision.pageFooterTextUpdated = true;
            this.domain.currentSelectedRevision.pageFooterText = $('#riSetupPageFooter').html();
        }
    }

}

export default ReportSetupController;
