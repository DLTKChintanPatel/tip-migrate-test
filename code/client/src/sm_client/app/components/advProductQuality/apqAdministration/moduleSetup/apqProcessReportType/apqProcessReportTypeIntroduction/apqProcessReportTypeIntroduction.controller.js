// LINT_TAG 7E76FDF10BC578F68B2FF9DD78211FC3CADC056E50FBE2F8CE343F20E91BE946
'use strict';
import $log from 'hlog';
import ApqProcessReportTypeController from '../apqProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class ApqProcessReportTypeIntroductionController extends ApqProcessReportTypeController {
    constructor(apqProcessReportTypeIntroductionService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, apqProcessReportTypeService, messageDialogBoxService) {
        super("apqProcessReportTypeIntroduction", apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.apqProcessReportTypeIntroductionService = apqProcessReportTypeIntroductionService;

        this.loadApqProcessReportIntroductionMemoText();
        this.setIsReadOnlyValue();

        this.scope.$on('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadApqProcessReportIntroductionMemoText();
            this.setIsReadOnlyValue();
        });
    }

    loadApqProcessReportIntroductionMemoText() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            this.loadApqProcessReportTypeMemoText('headerText', this.domain.currentSelectedRecord.pageHeaderMtsn);
        }
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introTextUpdated) {
            this.loadApqProcessReportTypeMemoText('introText', this.domain.currentSelectedRecord.introMtsn);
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

export default ApqProcessReportTypeIntroductionController;