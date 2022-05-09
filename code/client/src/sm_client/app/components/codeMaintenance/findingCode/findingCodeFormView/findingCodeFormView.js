// LINT_TAG 5C15062993D582C06528D9810C79DF06103C833EEC557B86A9A906BAA7DC6017
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import findingCodeFormViewComponent from './findingCodeFormView.component';
import findingCodeFormViewService from './findingCodeFormView.svc';

let findingCodeFormView = angular.module('findingCodeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.findingcode.findingcodeformview', {
                url: '/findingcodeformview',
                template: '<findingcodeformview></findingcodeformview>'
            });
    })
.directive('findingcodeformview', findingCodeFormViewComponent)
.factory('findingCodeFormViewService', findingCodeFormViewService.factory);

export default findingCodeFormView;
