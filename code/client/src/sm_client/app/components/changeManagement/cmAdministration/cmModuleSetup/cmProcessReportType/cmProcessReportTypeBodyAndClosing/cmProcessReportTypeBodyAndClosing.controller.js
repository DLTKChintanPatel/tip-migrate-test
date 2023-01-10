// LINT_TAG CE4659CC4A2D8A5DE473FE086FF4B154BF79B01050788C0B58FB74DD8FABC992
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

        this.closeTextEdit = () => {
            this.domain.currentSelectedRecord.closeTextUpdated = true;
            this.dataModified();
        };

        this.pageFooterTextEdit = () => {
            this.domain.currentSelectedRecord.pageFooterTextUpdated = true;
            this.dataModified();
        };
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
            "ngChangeEvent": this.closeTextEdit,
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
            "ngChangeEvent": this.pageFooterTextEdit,
        };

        this.zoomElement = this.pageFooterElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default CmProcessReportTypeBodyAndClosingController;