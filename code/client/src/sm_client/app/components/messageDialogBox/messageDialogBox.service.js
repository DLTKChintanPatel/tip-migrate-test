// LINT_TAG 7D2325C73325D98B8FA7DD03AAC8145B74B5C38DF18F73C0CB49C7F50DFEA64C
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
