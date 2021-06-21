// LINT_TAG 2BC4C702B03F9D2E301A73B278A6221C3185AFB9D1CA40A196A2E189D59DC6C6
'use strict';
import $log from 'hlog';
import RskProcessReportTypeController from '../rskProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class RskProcessReportTypeIntroductionController extends RskProcessReportTypeController {
    constructor(rskProcessReportTypeIntroductionService, dataService, $state, rskProcessReportTypeDomain, $q, $scope, $timeout, rskProcessReportTypeService, messageDialogBoxService) {
        super("rskProcessReportTypeIntroduction", rskProcessReportTypeService, dataService, $state, rskProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.rskProcessReportTypeIntroductionService = rskProcessReportTypeIntroductionService;

        this.loadRskProcessReportIntroductionMemoText();

        this.scope.$on('RSK_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadRskProcessReportIntroductionMemoText();
        });
    }

    loadRskProcessReportIntroductionMemoText() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            this.loadRskProcessReportTypeMemoText('headerText', this.domain.currentSelectedRecord.pageHeaderMtsn);
        }
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introTextUpdated) {
            this.loadRskProcessReportTypeMemoText('introText', this.domain.currentSelectedRecord.introMtsn);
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

export default RskProcessReportTypeIntroductionController;