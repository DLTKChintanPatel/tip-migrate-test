// LINT_TAG D013FF9661C335040123772B53CF0DEB4FE47442BD54ED43E6C0CF3E209D72A9
'use strict';
import $log from 'hlog';
import CmProcessReportTypeController from '../cmProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class CmProcessReportTypeBodyAndClosingController extends CmProcessReportTypeController {
    constructor(cmProcessReportTypeBodyAndClosingService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, cmProcessReportTypeService, messageDialogBoxService) {
        super("cmProcessReportTypeBodyAndClosing", cmProcessReportTypeService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.cmProcessReportTypeBodyAndClosingService = cmProcessReportTypeBodyAndClosingService;
        this.setIsReadOnlyValue();

        let self = this;
        this.loadCmProcessReportIntroductionMemoText();

        this.scope.$on('CM_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadCmProcessReportIntroductionMemoText();
        });
    }

    loadCmProcessReportIntroductionMemoText() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.closeTextUpdated) {
            this.loadCmProcessReportTypeMemoText('closeText', this.domain.currentSelectedRecord.closeMtsn);
        }
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageFooterTextUpdated) {
            this.loadCmProcessReportTypeMemoText('footerText', this.domain.currentSelectedRecord.pageFooterMtsn);
        }
    }

    getEditorConfigForClose() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.closeTextEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.closeText ',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForFooter() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.pageFooterTextEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageFooterText ',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemoClosing( ) {
        this.closeTextElement = {
            "id":            "pageHeader",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'closeText',
            "ngChangeEvent": this.closeTextEdit(),
        };

        this.zoomElement = this.closeTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemoFooter( ) {
        this.pageFooterElement = {
            "id":            "pageIntro",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageFooterText',
            "ngChangeEvent": this.pageFooterTextEdit(),
        };

        this.zoomElement = this.pageFooterElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    closeTextEdit() {
        this.domain.currentSelectedRecord.closeTextUpdated = true;
        this.dataModified();
    }

    pageFooterTextEdit() {
        this.domain.currentSelectedRecord.pageFooterTextUpdated = true;
        this.dataModified();
    }
}

export default CmProcessReportTypeBodyAndClosingController;