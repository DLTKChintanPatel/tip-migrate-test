// LINT_TAG 3EE7AA4DCB53678D40DC19CADEADA72F477D7C2F4C941C5CF5F201215183F79E
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
class ReportSetupController extends RiParametersController {
    constructor(reportSetupService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("reportSetup", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
            this.setContentEditableAttributes();
            this.loadMemoFields();
        });

        this.pageHeaderLoading = false;
        this.setContentEditableAttributes();
        this.pageFooterLoading = false;

        this.loadMemoFields();
        this.scope.$on('CANCEL_RI_PARAMETERS_CHANGES', ()=>{
            this.setContentEditableAttributes();
            this.loadMemoFields();
        });
        this.scope.$on('CREATE_RI_PARAMETER_REVISION', () => {
            this.setContentEditableAttributes();
            this.loadMemoFields();
        });
    }

    setContentEditableAttributes() {
        // $('#riSetupPageFooter').attr('contenteditable', !this.isFieldDisabled());
        // $('#riSetupPageHeader').attr('contenteditable', !this.isFieldDisabled());
    }

    setPageHeaderElement() {
        this.pageHeaderLoading = true;
        // $('#riSetupPageHeader').html(this.domain.currentSelectedRevision.pageHeaderText);
        this.unusedHeaderModel2 = this.domain.currentSelectedRevision.pageHeaderText;
        this.timeout(() => {
            this.pageHeaderLoading = false;
        }, 300);
    }

    loadMemoFields() {
        if (!this.objectIsEmpty(this.domain.currentSelectedRevision)) {
            if (!this.domain.pageHeaderTextUpdated) {
                this.loadPageHeaderMemo().then(() => {
                    this.setPageHeaderElement();
                });
            } else {
                this.setPageHeaderElement();
            }
            if (!this.domain.pageFooterTextUpdated) {
                this.loadPageFooterMemo().then(() => {
                    this.setPageFooterElement();
                });
            } else {
                this.setPageFooterElement();
            }
        } else {
            this.unusedHeaderModel2 = "";
            $('#riSetupPageFooter').html('');
        }
    }

    updateRIParamsPageHeaderText() {
        if (!this.pageHeaderLoading && this.unusedHeaderModel2 != this.domain.currentSelectedRevision.pageHeaderText) {
            this.domain.pageHeaderTextUpdated = true;
            this.domain.currentSelectedRevision.pageHeaderText = this.unusedHeaderModel2;
            this.valueChanged();
        }
    }

    setPageFooterElement() {
        this.pageFooterLoading = true;
        $('#riSetupPageFooter').html(this.domain.currentSelectedRevision.pageFooterText);
        this.unusedHeaderModel3 = this.domain.currentSelectedRevision.pageFooterText;
        this.timeout(() => {
            this.pageFooterLoading = false;
        }, 300);
    }

    updateRIParamsPageFooterText() {
        if (!this.pageFooterLoading && this.unusedHeaderModel3 != this.domain.currentSelectedRevision.pageFooterText) {
            this.domain.pageFooterTextUpdated = true;
            this.domain.currentSelectedRevision.pageFooterText = this.unusedHeaderModel3;
            this.valueChanged();
        }
    }

    getEditorConfigHeader() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateRIParamsPageHeaderText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isFieldDisabled()';
        editorConfig.bindingOptions = {
            "value":    'vm.unusedHeaderModel2',
            "readOnly": 'vm.isFieldDisabled()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigFooter() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateRIParamsPageFooterText();
                }
            });
        };
        editorConfig.readOnly = 'vm.isFieldDisabled()';
        editorConfig.bindingOptions = {
            "value":    'vm.unusedHeaderModel3',
            "readOnly": 'vm.isFieldDisabled()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default ReportSetupController;
