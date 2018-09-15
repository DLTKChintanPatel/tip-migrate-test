// LINT_TAG E552A04EBD426F3705500D1F14FC4D93FBF60B6C77317D2520FE0C5A60A5145A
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