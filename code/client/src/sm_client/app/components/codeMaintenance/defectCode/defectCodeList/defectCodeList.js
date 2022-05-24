// LINT_TAG 9E5072C92C28A705FAF6C497231AD7674A4D91F58DAD20B46B5CCAEDE3CB1299
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import defectCodeListComponent from './defectCodeList.component';
import defectCodeListService from './defectCodeList.svc';

let defectCodeList = angular.module('defectCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectcode.defectcodelist', {
                url: '/defectcodelist',
                template: '<defectcodelist></defectcodelist>'
            });
    })
.directive('defectcodelist', defectCodeListComponent)
.factory('defectCodeListService', defectCodeListService.factory);

export default defectCodeList;