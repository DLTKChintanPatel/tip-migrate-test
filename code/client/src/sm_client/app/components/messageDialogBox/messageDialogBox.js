// LINT_TAG 9A8C3728B337A21EB8C0B8E482A606B6678790993538AE547884ADE3D8F478F7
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
