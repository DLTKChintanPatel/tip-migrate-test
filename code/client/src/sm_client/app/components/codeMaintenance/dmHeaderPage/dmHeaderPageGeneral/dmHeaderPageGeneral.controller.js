// LINT_TAG 712FABB1E9D268B7A101B38428938A3AF9693C7062CA9544F0BD7A344139838A
'use strict';
import $log from 'hlog';
import DmHeaderPageController from '../dmHeaderPage.controller'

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
        let headerEditable = document.getElementById('headerMemo');
        headerEditable.addEventListener('input', () => {
            this.updateDmHeaderPageHeaderText();
        });
        this.loadDmHeaderPageHeader();

        this.scope.$on('DM_HEADER_PAGE_RECORD_CHANGED', (event, arg) => {
            this.loadDmHeaderPageHeader();
        });
    }

    updateDmHeaderPageHeaderText() {
        if (!this.headerLoading && $('#headerMemo').html() != this.domain.currentSelectedRecord.pageHeaderText) {
            this.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
            this.domain.currentSelectedRecord.pageHeaderText = $('#headerMemo').html();
            setTimeout(() => {
                this.dataModified();
            }, 0);
        }
    }

    loadDmHeaderPageHeader() {
        $('#headerMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            let dmHeaderPageHeaderRequestDto = {
                'moduleType': 'DM',
                'rStatus': 'A',
                'mtsn': this.domain.currentSelectedRecord.pageHeaderMtsn,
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
                        $('#headerMemo').html(data.memoHtml);
                        setTimeout(() => {
                            this.headerLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.pageHeaderText = '';
                $('#headerMemo').html('');
            }
        }
    }

    cleanup(eventType, event) {
        $log.info('cleanup eventType =' + eventType);
        let doLogout = true;
        switch (eventType) {
            case 'stateChange':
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
        return doLogout;
    }
}

export default DmHeaderPageGeneralController;
