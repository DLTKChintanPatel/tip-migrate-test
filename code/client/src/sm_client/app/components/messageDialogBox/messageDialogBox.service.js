// LINT_TAG 8FAD1E29972B66AD56D4EDBD5D0755F275572708151F606194D8E2BB5053B4D
'use strict'
import controller from './messageDialogBox.controller'
import template from './messageDialogBox.html!text';

class MessageDialogBoxService {
    constructor($modal, $q) {
        this.modal = $modal;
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
          }, function(response) {
            deferred.resolve(response);
          });
          
          return deferred.promise;
      }

    static factory ($modal, $q) {
        return new MessageDialogBoxService($modal, $q);
    }
}

MessageDialogBoxService.factory.$inject = [ '$modal', '$q' ];

export default MessageDialogBoxService;
