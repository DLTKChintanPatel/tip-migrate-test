// LINT_TAG 3D688B51C1F482C1EC6484F928E8333ABC966CECB5FE48F990C8239D4C4277B4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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