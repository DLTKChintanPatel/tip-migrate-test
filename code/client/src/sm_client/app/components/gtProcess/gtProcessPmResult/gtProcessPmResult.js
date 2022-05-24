// LINT_TAG 57DC98B8792E188CD8F8757F6F46ED3894D25675CF77FEFAB4AE5DE3D360F0E1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import gtProcessPmResultComponent from './gtProcessPmResult.component';
import gtProcessPmResultService from './gtProcessPmResult.svc';

let gtProcessPmResult = angular.module('gtprocesspmresult', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesspmresult', {
                url: '/gtprocesspmresult',
                template: '<gtprocesspmresult></gtprocesspmresult>'
            });
    })
.directive('gtprocesspmresult', gtProcessPmResultComponent)
.factory('gtProcessPmResultService', gtProcessPmResultService.factory);

export default gtProcessPmResult;