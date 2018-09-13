// LINT_TAG 31B4371355873CB3E0D08BFD930D3B0BB63C12D90D63BF6C625B36AC0C45C9F6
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