// LINT_TAG 2F2E1C76E2BC75EE4C8861C9214034BD648A89398ACD81C3FC719372D48D647F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import findingCodeFormViewComponent from './findingCodeFormView.component';
import findingCodeFormViewService from './findingCodeFormView.svc';

let findingCodeFormView = angular.module('findingCodeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.findingcode.findingcodeformview', {
                url: '/findingcodeformview',
                template: '<findingcodeformview></findingcodeformview>'
            });
    })
.directive('findingcodeformview', findingCodeFormViewComponent)
.factory('findingCodeFormViewService', findingCodeFormViewService.factory);

export default findingCodeFormView;