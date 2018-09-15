// LINT_TAG D7CF770DCB898CD585529B620FDFD3041914E1925B5E020A892E85DB420A5C7B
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