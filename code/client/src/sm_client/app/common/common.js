// LINT_TAG 6D0B2C9A4D6A25EAE2718B86AEE3309DB02C1F0FCB947B7D271E60C1ADBC2CCA
import angular from 'angular';
import RestServiceProvider from './dataservice/restServiceProvider';
import DataService from './dataservice/dataService';
import UserService from './user/user.svc';
import './routerdebug/routerdebug.svc';
import 'gsklee/ngStorage';

export default angular.module('app.common', [
    'ConsoleLogger','ngStorage'
]).provider('restService', RestServiceProvider)
    .factory('dataService', DataService.factory)
    .factory('userService', UserService.factory)
    .directive('capitalize', function() {
        // allows the ability to force fields to capitalize through a single directive name call
        //requires ng-model to work.
        //if you need to dynamically change from caps to lowercase, use this ng-change instead:
        //ng-change="vm.ctrValue = (vm.capitalize == 'checkValue' ? (vm.ctrValue | uppercase) : vm.ctrValue)"
        //where ctrValue is the ng-model or bind you need to set, 
        //and vm.capitalize can be whatever value determines uppercase
        return {
            require: 'ngModel',
            link: function(scope, element, attrs, modelCtrl) {
                attrs.$observe('capitalize', function(value){
                    if(value){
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
                        }
                        modelCtrl.$parsers.push(capitalize);
                        capitalize(scope[attrs.ngModel]); // capitalize initial value
                    }
                });
            }
        };
    })
    .directive('tolowercase', function() {
        return {
            require: 'ngModel',
            link: function(scope, element, attrs, modelCtrl) {
                attrs.$observe('tolowercase', function(value){
                    if(value){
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
                        }
                        modelCtrl.$parsers.push(tolowercase);
                        tolowercase(scope[attrs.ngModel]); // lowercase initial value
                    }
                });
            }
        };
    });

