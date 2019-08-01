// LINT_TAG 160552EB20F87917104CF7CE2264AA1BE670CC0ACCA0FCC37C901DE03815A787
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
