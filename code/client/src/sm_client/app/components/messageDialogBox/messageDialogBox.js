// LINT_TAG 250A956B8995BD36A3D200C6ED740BFDBDCD72E0FAAF96086BA4BBA3695F7194
'use strict'
import 'angular-ui';
import messageDialogBoxService from './messageDialogBox.service'

let MessageDialogBox = angular.module('messageDialogBox', ['ui.bootstrap', 'app.common'])
.factory('messageDialogBoxService', messageDialogBoxService.factory)
.directive('ngEnter', function($document) {
    return {
      scope: {
        ngEnter: "&"
      },
      link: function(scope, element, attrs) {
        var enterWatcher = function(event) {
          if (event.which === 13) {
            scope.ngEnter();
            scope.$apply();
            event.preventDefault();
            $document.unbind("keydown keypress", enterWatcher);
          }
        };
        $document.bind("keydown keypress", enterWatcher);
      }
    }
  });

  export default MessageDialogBox;
