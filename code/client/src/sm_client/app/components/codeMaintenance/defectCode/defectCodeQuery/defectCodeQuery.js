// LINT_TAG D8B55835E668D7D5E4E8A9A45574D265973375C90FAF03AF9F90A91351AEC9BB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import defectCodeQueryComponent from './defectCodeQuery.component';
import defectCodeQueryService from './defectCodeQuery.svc';

let defectCodeQuery = angular.module('defectCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectcode.defectcodequery', {
                url: '/defectcodequery',
                template: '<defectcodequery></defectcodequery>'
            });
    })
.directive('defectcodequery', defectCodeQueryComponent)
.factory('defectCodeQueryService', defectCodeQueryService.factory);

export default defectCodeQuery;