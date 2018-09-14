// LINT_TAG 67111FA6FAE671CEC7A0140815342FE45D75867C47CD4722E3082C0FC0AF638B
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