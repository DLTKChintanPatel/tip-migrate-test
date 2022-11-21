// LINT_TAG 4AB453077B57957E5C1394C6F676058C8AEE8AA2C4ED8F08F010F56F81F0DFC7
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

        this.introTextEdit = () => {
            this.domain.currentSelectedRecord.introTextUpdated = true;
            this.dataModified();
        };

        this.pageHeaderTextEdit = () => {
            this.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
            this.dataModified();
        };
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
        editorConfig.readOnly = '!vm.allowEditField()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.introText ',
            "readOnly": '!vm.allowEditField()',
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
        editorConfig.readOnly = '!vm.allowEditField()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageHeaderText ',
            "readOnly": '!vm.allowEditField()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemoPageHeader( ) {
        this.pageHeaderElement = {
            "id":            "pageHeader",
            "isReadOnly":    !this.allowEditField(),
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageHeaderText',
            "ngChangeEvent": this.pageHeaderTextEdit,
        };
        this.zoomElement = this.pageHeaderElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemoIntroduction( ) {
        this.pageIntroElement = {
            "id":            "pageIntro",
            "isReadOnly":    !this.allowEditField(),
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'introText',
            "ngChangeEvent": this.introTextEdit,
        };

        this.zoomElement = this.pageIntroElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default RskProcessReportTypeIntroductionController;