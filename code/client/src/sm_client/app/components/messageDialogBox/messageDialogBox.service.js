// LINT_TAG CE194B5B7C22F6F36403DA2CA24E824C479694E7919EF8B0D9959E1D3F166804
'use strict';
import controller from './messageDialogBox.controller';
import template from './messageDialogBox.html!text';

class MessageDialogBoxService {
    constructor($uibModal, $q, dataService) {
        this.modal = $uibModal;
        this.q = $q;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
    }

    show(key, modalMode, modalHeader, { isHtmlMessage } = { "isHtmlMessage": false }) {
        var deferred = this.q.defer();

        let message = key.trim();
        if (!this.vari || this.vari.length <= 0) {
            this.vari = this.dataService.returnLanguage();
        }
        if (this.vari[0][message]) {
            message = this.vari[0][message];
        }

        var modalInstance = this.modal.open({
            "template":     template,
            "controller":   controller,
            "controllerAs": 'vm',
            "backdrop":     'static',
            "resolve":      {
                "message": function() {
                    return message;
                },
                "modalMode": function() {
                    return modalMode;
                },
                "modalHeader": function() {
                    return modalHeader;
                },
                "isHtmlMessage": function() {
                    return isHtmlMessage;
                }
            }
        });

        modalInstance.result.then(function(response) {
            deferred.resolve(response);
            setTimeout(() => {
                if ($('.modal').hasClass('in')) {
                    $('body').addClass('modal-open');
                }
            }, 100);
        }, function(response) {
            deferred.resolve(response);
            setTimeout(() => {
                if ($('.modal').hasClass('in')) {
                    $('body').addClass('modal-open');
                }
            }, 100);
        });

        return deferred.promise;
    }

    static factory ($uibModal, $q, dataService) {
        return new MessageDialogBoxService($uibModal, $q, dataService);
    }
}

MessageDialogBoxService.factory.$inject = [ '$uibModal', '$q', 'dataService' ];

export default MessageDialogBoxService;
