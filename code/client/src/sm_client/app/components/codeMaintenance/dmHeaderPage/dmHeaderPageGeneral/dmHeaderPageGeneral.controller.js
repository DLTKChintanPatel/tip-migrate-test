// LINT_TAG 953FE214C0E771AA58E23491CC79D6FFA7439E0348826A92C8CA8837B5D8C221
'use strict';
import $log from 'hlog';
import DmHeaderPageController from '../dmHeaderPage.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';

class DmHeaderPageGeneralController extends DmHeaderPageController {
    constructor(dmHeaderPageGeneralService, dataService, $state, dmHeaderPageDomain, $stateParams, $q, $scope, $location, $timeout, dmHeaderPageService, messageDialogBoxService) {
        super('dmHeaderPageGeneral', dmHeaderPageService, dataService, $state, dmHeaderPageDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmHeaderPageGeneralService = dmHeaderPageGeneralService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmHeaderPageService = dmHeaderPageService;
        this.domain = dmHeaderPageDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.headerLoading = false;
        this.loadDmHeaderPageHeader();

        this.scope.$on('DM_HEADER_PAGE_RECORD_CHANGED', (event, arg) => {
            this.loadDmHeaderPageHeader();
        });

        this.pageHeaderEdit = () => {
            this.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
            this.dataModified();
        };
    }

    loadDmHeaderPageHeader() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            let dmHeaderPageHeaderRequestDto = {
                'moduleType':   'DM',
                'rStatus':      'A',
                'mtsn':         this.domain.currentSelectedRecord.pageHeaderMtsn,
                'businessUnit': this.domain.currentSelectedRecord.businessUnit
            };
            if (dmHeaderPageHeaderRequestDto.mtsn != null && dmHeaderPageHeaderRequestDto.mtsn != 0) {
                this.dmHeaderPageGeneralService.getMemoText(dmHeaderPageHeaderRequestDto).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.headerLoading = true;
                        this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                        this.domain.currentSelectedRecord.pageHeaderText = data.memoHtml;
                        setTimeout(() => {
                            this.headerLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.pageHeaderText = '';
            }
        }
    }

    cleanup(eventType, event) {
        $log.info('cleanup eventType =' + eventType);
        let doLogout = true;
        switch (eventType) {
            case 'stateChange': {
                super.cleanup();
                $log.info('goingtostate=', super.getGoingToState());
                let goingToState = super.getGoingToState();
                if (this.domain.recordEdited && goingToState.includes('app.dmheaderpage.dmheaderpagelist')) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            }
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
        }
        return doLogout;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageHeaderText',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemo( ) {
        this.pageHeaderTextElement = {
            "id":            "pageHeaderText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageHeaderText',
            "ngChangeEvent": this.pageHeaderEdit,
        };

        this.zoomElement = this.pageHeaderTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default DmHeaderPageGeneralController;
