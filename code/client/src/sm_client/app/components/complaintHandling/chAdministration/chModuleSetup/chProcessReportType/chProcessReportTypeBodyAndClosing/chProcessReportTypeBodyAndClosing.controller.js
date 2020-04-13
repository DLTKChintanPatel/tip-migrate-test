// LINT_TAG 8F5166A86154AFB73958446B20015A80544A12DAAF1CD1B44E9D89F485B0D3E4
'use strict';
import $log from 'hlog';
import ChProcessReportTypeController from '../chProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class ChProcessReportTypeBodyAndClosingController extends ChProcessReportTypeController {
    constructor(chProcessReportTypeBodyAndClosingService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, chProcessReportTypeService, messageDialogBoxService) {
        super("chProcessReportTypeBodyAndClosing", chProcessReportTypeService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chProcessReportTypeBodyAndClosingService = chProcessReportTypeBodyAndClosingService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.pageFooterLoading = false;
        this.loadChProcessReportTypePageFooter();

        this.closeLoading = false;
        this.loadChProcessReportTypeClose();

        this.scope.$on('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadChProcessReportTypePageFooter();
            this.loadChProcessReportTypeClose();
        });

        this.pageFooterTextEdit = () => {
            this.domain.currentSelectedRecord.pageFooterTextUpdated = true;
            this.dataModified();
        };
    
        this.closingTextEdit = () => {
            this.domain.currentSelectedRecord.closingTextUpdated = true;
            this.dataModified();
        };
    }

    loadChProcessReportTypeClose() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.closingTextUpdated) {
            let chProcessReportTypeCloseRequestDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.closingMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (chProcessReportTypeCloseRequestDto.mtsn != null && chProcessReportTypeCloseRequestDto.mtsn != 0) {
                this.chProcessReportTypeBodyAndClosingService.getMemoText( chProcessReportTypeCloseRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.closeLoading = true;
                        this.domain.currentSelectedRecord.closingTextUpdated = false;
                        this.domain.currentSelectedRecord.closingText = data.memoHtml;
                        setTimeout(() => {
                            this.closeLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.closingTextUpdated = false;
                this.domain.currentSelectedRecord.closingText = '';
            }
        }
    }

    loadChProcessReportTypePageFooter() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageFooterTextUpdated) {
            let chProcessReportTypePageFooterRequestDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.pageFooterMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (chProcessReportTypePageFooterRequestDto.mtsn != null && chProcessReportTypePageFooterRequestDto.mtsn != 0) {
                this.chProcessReportTypeBodyAndClosingService.getMemoText( chProcessReportTypePageFooterRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.pageFooterLoading = true;
                        this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                        this.domain.currentSelectedRecord.pageFooterText = data.memoHtml;
                        setTimeout(() => {
                            this.pageFooterLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                this.domain.currentSelectedRecord.pageFooterText = '';
            }
        }
    }

    getEditorConfigCorClose() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.currentSelectedRecord.closingTextUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.closingText',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForFooter() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.currentSelectedRecord.pageFooterTextUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageFooterText',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemo( ) {
        this.closingTextElement = {
            "id":            "closingText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'closingText',
            "ngChangeEvent": this.closingTextEdit,
        };

        this.zoomElement = this.closingTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemo1( ) {
        this.pageFooterTextElement = {
            "id":            "pageFooterText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageFooterText',
            "ngChangeEvent": this.pageFooterTextEdit,
        };

        this.zoomElement = this.pageFooterTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default ChProcessReportTypeBodyAndClosingController;