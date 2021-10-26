// LINT_TAG 3D0BF069BB15E4FD35E9B0A653847FA063AB1201BF836D028DEBE784BA1F058A
import angular from 'angular';
import RestServiceProvider from './dataservice/restServiceProvider';
import DataService from './dataservice/dataService';
import UserService from './user/user.svc';
import './routerdebug/routerdebug.svc';
import 'gsklee/ngStorage';
import tipDateField from '../components/common/tipDateField/tipDateField';

export default angular.module('app.common', [
    'ConsoleLogger', 'ngStorage', tipDateField.name
]).provider('restService', RestServiceProvider)
    .factory('dataService', DataService.factory)
    .factory('userService', UserService.factory)
    .directive('validateNumber', () => {
        // allows the validation of strings as numbers
        return {
            "restrict": 'A',
            "require":  'ngModel',
            "link":     (scope, element, attrs, modelCtrl) => {
                modelCtrl.$parsers.unshift((value) => {
                    let valid = true;
                    if (value !== null && value !== undefined && value.length > 0) {
                        let firstRegex = /^-?[0-9]+$/g;
                        let secondRegex = /^\.[0-9]+$/g;
                        let decimalIndex = value.indexOf('.');
                        if (decimalIndex == -1) {
                            if (!value.match(firstRegex)) {
                                valid = false;
                            }
                        } else {
                            if ((decimalIndex > 0 && !value.substring(0, decimalIndex).match(firstRegex)) || !value.substring(decimalIndex).match(secondRegex)) {
                                valid = false;
                            }
                        }
                    }
                    if (value !== null && value !== undefined && value.length > 0 && valid) {
                        if (typeof value != 'number') {
                            value = parseFloat(value);
                        }
                        if (value == Number.MIN_VALUE || value == Number.MAX_VALUE || value == Infinity || value == -Infinity || isNaN(value)) {
                            valid = false;
                        }
                        if ((attrs.min !== undefined && attrs.min !== null && attrs.min !== '') && value < parseFloat(attrs.min)) {
                            valid = false;
                        }
                        if ((attrs.max !== undefined && attrs.max !== null && attrs.max !== '') && value > parseFloat(attrs.max)) {
                            valid = false;
                        }
                        if (valid) {
                            return value;
                        } else {
                            return null;
                        }
                    } else {
                        return null;
                    }
                });
                scope.$on('$destroy', () => {
                    element.off('blur');
                });
                element.on('blur', () => {
                    let value = modelCtrl.$viewValue;
                    let valid = true;
                    if (value !== null && value !== undefined && value.length > 0) {
                        let firstRegex = /^-?[0-9]+$/g;
                        let secondRegex = /^\.[0-9]+$/g;
                        let decimalIndex = value.indexOf('.');
                        if (decimalIndex == -1) {
                            if (!value.match(firstRegex)) {
                                valid = false;
                            }
                        } else {
                            if ((decimalIndex > 0 && !value.substring(0, decimalIndex).match(firstRegex)) || !value.substring(decimalIndex).match(secondRegex)) {
                                valid = false;
                            }
                        }
                        if (decimalIndex == 0 && valid) {
                            element.val('0' + value);
                        }
                    }
                    if (valid) {
                        element.removeClass('invalid-number-format');
                    } else {
                        setTimeout(() => {
                            element.focus();
                        }, 0);
                        element.addClass('invalid-number-format');
                    }
                    if (value !== null && value !== undefined && value.length > 0 && valid) {
                        if (typeof value != 'number') {
                            value = parseFloat(value);
                        }
                        if (value == Number.MIN_VALUE || value == Number.MAX_VALUE || value == Infinity || value == -Infinity || isNaN(value)) {
                            valid = false;
                        }
                        if ((attrs.min !== undefined && attrs.min !== null && attrs.min !== '') && value < parseFloat(attrs.min)) {
                            valid = false;
                        }
                        if ((attrs.max !== undefined && attrs.max !== null && attrs.max !== '') && value > parseFloat(attrs.max)) {
                            valid = false;
                        }
                        if (valid) {
                            element.removeClass('invalid-number-range');
                        } else {
                            setTimeout(() => {
                                element.focus();
                            }, 0);
                            element.addClass('invalid-number-range');
                        }
                    } else {
                        element.removeClass('invalid-number-range');
                    }
                    scope.$apply();
                });
            }
        };
    })
    .directive('capitalize', function() {
        // allows the ability to force fields to capitalize through a single directive name call
        //requires ng-model to work.
        //if you need to dynamically change from caps to lowercase, use this ng-change instead:
        //ng-change="vm.ctrValue = (vm.capitalize == 'checkValue' ? (vm.ctrValue | uppercase) : vm.ctrValue)"
        //where ctrValue is the ng-model or bind you need to set,
        //and vm.capitalize can be whatever value determines uppercase
        return {
            "require": 'ngModel',
            "link":    function(scope, element, attrs, modelCtrl) {
                attrs.$observe('capitalize', function(value) {
                    if (value) {
                        let capitalize = function(inputValue) {
                            if (inputValue == undefined) inputValue = '';
                            let capitalized = inputValue.toUpperCase();
                            if (capitalized !== inputValue) {
                                // see where the cursor is before the update so that we can set it back
                                let selectionStart = element[0].selectionStart;
                                let selectionEnd = element[0].selectionEnd;
                                modelCtrl.$setViewValue(capitalized);
                                modelCtrl.$render();
                                // set back the cursor after rendering
                                element[0].selectionStart = selectionStart;
                                element[0].selectionEnd = selectionEnd;
                            }
                            return capitalized;
                        };
                        modelCtrl.$parsers.push(capitalize);
                        capitalize(scope[attrs.ngModel]); // capitalize initial value
                    }
                });
            }
        };
    })
    .directive('tolowercase', function() {
        return {
            "require": 'ngModel',
            "link":    function(scope, element, attrs, modelCtrl) {
                attrs.$observe('tolowercase', function(value) {
                    if (value) {
                        let tolowercase = function(inputValue) {
                            if (inputValue == undefined) inputValue = '';
                            let lowercased = inputValue.toLowerCase();
                            if (lowercased !== inputValue) {
                                // see where the cursor is before the update so that we can set it back
                                let selectionStart = element[0].selectionStart;
                                let selectionEnd = element[0].selectionEnd;
                                modelCtrl.$setViewValue(lowercased);
                                modelCtrl.$render();
                                // set back the cursor after rendering
                                element[0].selectionStart = selectionStart;
                                element[0].selectionEnd = selectionEnd;
                            }
                            return lowercased;
                        };
                        modelCtrl.$parsers.push(tolowercase);
                        tolowercase(scope[attrs.ngModel]); // lowercase initial value
                    }
                });
            }
        };
    })
    .factory('sizeWatcher', [ '$interval', function ($interval) {
        return function (element, rate) {
            (this.update = () => {
                this.dimensions = [ element.clientWidth, element.clientHeight ];
            })();
            this.monitor = $interval(this.update, rate, 0, true);
            this.group = [ () => this.dimensions[0], () => this.dimensions[1] ];
            this.cancel = () => $interval.cancel(this.monitor);
        };
    } ])
    .directive('onResize', [ 'sizeWatcher', function (sizeWatcher) {
        return {
            "restrict": 'A',
            "scope":    { "onResize": '&' },
            // "scope":    { "onResize": '&' },
            "link":     function ($scope, $element, $attrs) {
                let container = $element[0];
                let watcher = new sizeWatcher(container, 250);
                $scope.$watchGroup(watcher.group, values => {
                    $scope.onResize({
                        "width":  container.clientWidth,
                        "height": container.clientHeight
                    });
                });
                $scope.$on('$destroy', watcher.cancel);
            }
        };
    } ]);

