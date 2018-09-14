// LINT_TAG BB74ECF513C6FFD484B29817FB91921E375A07CE31FACF005DBB19C9D4BF4BAF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import causeCodeListComponent from './causeCodeList.component';
import causeCodeListService from './causeCodeList.svc';

let causeCodeList = angular.module('causeCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.causecode.causecodelist', {
                url: '/causecodelist',
                template: '<causecodelist></causecodelist>'
            });
    })
.directive('causecodelist', causeCodeListComponent)
.factory('causeCodeListService', causeCodeListService.factory);

export default causeCodeList;