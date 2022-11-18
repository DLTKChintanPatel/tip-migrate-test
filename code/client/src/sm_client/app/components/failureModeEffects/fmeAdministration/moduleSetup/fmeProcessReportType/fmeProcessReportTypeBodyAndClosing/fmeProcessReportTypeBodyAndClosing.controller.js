// LINT_TAG 47095505660B131064593C7482DCCB7E7D02CC2F94C4FD8CA39FE7AC61739C50
'use strict';
import $log from 'hlog';
import FmeProcessReportTypeController from '../fmeProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class FmeProcessReportTypeBodyAndClosingController extends FmeProcessReportTypeController {
    constructor(fmeProcessReportTypeBodyAndClosingService, dataService, $state, fmeProcessReportTypeDomain, $q, $scope, $timeout, fmeProcessReportTypeService, messageDialogBoxService) {
        super("fmeProcessReportTypeBodyAndClosing", fmeProcessReportTypeService, dataService, $state, fmeProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.fmeProcessReportTypeBodyAndClosingService = fmeProcessReportTypeBodyAndClosingService;

        let self = this;
        this.loadFmeProcessReportIntroductionMemoText();

        this.scope.$on('FME_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadFmeProcessReportIntroductionMemoText();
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

    loadFmeProcessReportIntroductionMemoText() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.closeTextUpdated) {
            this.loadFmeProcessReportTypeMemoText('closeText', this.domain.currentSelectedRecord.closeMtsn);
        }
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageFooterTextUpdated) {
            this.loadFmeProcessReportTypeMemoText('footerText', this.domain.currentSelectedRecord.pageFooterMtsn);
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

export default FmeProcessReportTypeBodyAndClosingController;