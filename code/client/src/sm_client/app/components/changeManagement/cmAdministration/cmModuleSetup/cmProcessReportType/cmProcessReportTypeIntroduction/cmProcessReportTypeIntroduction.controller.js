// LINT_TAG 4F0CADA8D64DF91DCC8B602428CAF29598041D361EDA5D3FE0825C6B2A82811
'use strict';
import $log from 'hlog';
import CmProcessReportTypeController from '../cmProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class CmProcessReportTypeIntroductionController extends CmProcessReportTypeController {
    constructor(cmProcessReportTypeIntroductionService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, cmProcessReportTypeService, messageDialogBoxService) {
        super("cmProcessReportTypeIntroduction", cmProcessReportTypeService, dataService, $state, cmProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.cmProcessReportTypeIntroductionService = cmProcessReportTypeIntroductionService;
        this.setIsReadOnlyValue();

        this.loadCmProcessReportIntroductionMemoText();

        this.scope.$on('CM_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadCmProcessReportIntroductionMemoText();
        });
    }

    loadCmProcessReportIntroductionMemoText() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            this.loadCmProcessReportTypeMemoText('headerText', this.domain.currentSelectedRecord.pageHeaderMtsn);
        }
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introTextUpdated) {
            this.loadCmProcessReportTypeMemoText('introText', this.domain.currentSelectedRecord.introMtsn);
        }
    }

    getEditorConfigForIntro() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.introTextEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.introText ',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForHeader() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.pageHeaderTextEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageHeaderText ',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemoPageHeader( ) {
        this.pageHeaderElement = {
            "id":            "pageHeader",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageHeaderText',
            "ngChangeEvent": this.pageHeaderTextEdit(),
        };
        this.zoomElement = this.pageHeaderElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemoIntroduction( ) {
        this.pageIntroElement = {
            "id":            "pageIntro",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'introText',
            "ngChangeEvent": this.introTextEdit(),
        };

        this.zoomElement = this.pageIntroElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    introTextEdit() {
        this.domain.currentSelectedRecord.introTextUpdated = true;
        this.dataModified();
    }

    pageHeaderTextEdit() {
        this.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
        this.dataModified();
    }
}

export default CmProcessReportTypeIntroductionController;