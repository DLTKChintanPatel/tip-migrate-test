// LINT_TAG AAE6446BC24C2C66D06DD05250A5C63B44754682B68C20A70E4522F48A07F6FB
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

    show(key, modalMode, modalHeader) {
        var deferred = this.q.defer();

        let message = key.trim();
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
