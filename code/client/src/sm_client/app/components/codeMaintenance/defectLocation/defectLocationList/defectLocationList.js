// LINT_TAG 72DF6D7C61001202FC744ECCB9CC73150F46730BB978667DEE10A90A762C38A3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import defectLocationListComponent from './defectLocationList.component';
import defectLocationListService from './defectLocationList.svc';

let defectLocationList = angular.module('defectLocationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectlocation.defectlocationlist', {
                url: '/defectlocationlist',
                template: '<defectlocationlist></defectlocationlist>'
            });
    })
.directive('defectlocationlist', defectLocationListComponent)
.factory('defectLocationListService', defectLocationListService.factory);

export default defectLocationList;