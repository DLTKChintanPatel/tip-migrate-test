// LINT_TAG 9CDD0619D015F308A9F0CDB516D23D97A5F7E947A1E249F55797E961BC6A5326
'use strict';
import 'angular-ui';
import messageDialogBoxService from './messageDialogBox.service';

let MessageDialogBox = angular.module('messageDialogBox', [ 'ui.bootstrap', 'app.common' ])
    .factory('messageDialogBoxService', messageDialogBoxService.factory)
    .directive('ngEnter', function($document) {
        return {
            "scope": {
                "ngEnter": "&"
            },
            "link": function(scope, element, attrs) {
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
        };
    });

export default MessageDialogBox;
