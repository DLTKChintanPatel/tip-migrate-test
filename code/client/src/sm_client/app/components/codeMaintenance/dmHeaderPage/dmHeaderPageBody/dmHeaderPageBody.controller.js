// LINT_TAG FDF2DC0995A0492894ECBF9DBF6D84A4B1126199F4D96015B574EFAD02D95D20
'use strict';
import DmHeaderPageController from '../dmHeaderPage.controller'
import $log from 'hlog';

class DmHeaderPageBodyController extends DmHeaderPageController {
    constructor(dmHeaderPageBodyService, dataService, $state, dmHeaderPageDomain, $stateParams, $q, $scope, $location, $timeout, dmHeaderPageService, messageDialogBoxService) {
        super('dmHeaderPageBody', dmHeaderPageService, dataService, $state, dmHeaderPageDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.parentScope = $scope.$parent.$parent;
        this.dmHeaderPageBodyService = dmHeaderPageBodyService;

        this.pageFooterLoading = false;
        let pageFooterEditable = document.getElementById('pageFooterMemo');
        pageFooterEditable.addEventListener('input', () => {
            this.updateDmHeaderPageFooterText();
        });
        this.loadDmHeaderPageFooter();

        this.scope.$on('DM_HEADER_PAGE_RECORD_CHANGED', (event, arg) => {
            this.loadDmHeaderPageFooter();
        });
    }

    updateDmHeaderPageFooterText() {
        if (!this.pageFooterLoading && $('#pageFooterMemo').html() != this.domain.currentSelectedRecord.pageFooterText) {
            this.domain.currentSelectedRecord.pageFooterTextUpdated = true;
            this.domain.currentSelectedRecord.pageFooterText = $('#pageFooterMemo').html();
            setTimeout(() => {
                this.dataModified();
            }, 0);
        }
    }

    loadDmHeaderPageFooter() {
        $('#pageFooterMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageFooterTextUpdated) {
            let dmHeaderPageHeaderRequestDto = {
                'moduleType': 'DM',
                'rStatus': 'A',
                'mtsn': this.domain.currentSelectedRecord.pageFooterMtsn,
                'businessUnit': this.domain.currentSelectedRecord.businessUnit
            };
            if (dmHeaderPageHeaderRequestDto.mtsn != null && dmHeaderPageHeaderRequestDto.mtsn != 0) {
                this.dmHeaderPageBodyService.getMemoText(dmHeaderPageHeaderRequestDto).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.pageFooterLoading = true;
                        this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                        this.domain.currentSelectedRecord.pageFooterText = data.memoHtml;
                        $('#pageFooterMemo').html(data.memoHtml);
                        setTimeout(() => {
                            this.pageFooterLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                this.domain.currentSelectedRecord.pageFooterText = '';
                $('#pageFooterMemo').html('');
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

export default DmHeaderPageBodyController;
