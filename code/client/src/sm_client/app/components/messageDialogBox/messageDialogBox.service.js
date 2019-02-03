// LINT_TAG 9F14910E6DA9CAFE6DC6D45A9858BAA77F78842EC8AFF45D3E5DC9CB59270FCC
'use strict'
import controller from './messageDialogBox.controller'
import template from './messageDialogBox.html!text';

class MessageDialogBoxService {
    constructor($uibModal, $q) {
        this.modal = $uibModal;
        this.q = $q;
    }

    show(message, modalMode, modalHeader) {
        var deferred = this.q.defer();
        var modalInstance = this.modal.open({
            template: template,
            controller: controller,
            controllerAs: 'vm',
            backdrop: 'static',
            resolve: {
                message: function() {
                    return message;
                },
                modalMode: function() {
                    return modalMode;
                },
                modalHeader: function() {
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

    static factory ($uibModal, $q) {
        return new MessageDialogBoxService($uibModal, $q);
    }
}

MessageDialogBoxService.factory.$inject = [ '$uibModal', '$q' ];

export default MessageDialogBoxService;
