// LINT_TAG C11660B1D8EF699B668B16BA4418CB66DDC991673602F61BBEA24122C7192254
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import currentBusinessUnitComponent from './currentBusinessUnit.component';
import currentBusinessUnitService from './currentBusinessUnit.svc';

let currentBusinessUnit = angular.module('currentBusinessUnit', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.currentbusinessunit', {
                url: '/currentbusinessunit',
                template: '<currentbusinessunit></currentbusinessunit>'
            });
    })
.directive('currentbusinessunit', currentBusinessUnitComponent)
.factory('currentBusinessUnitService', currentBusinessUnitService.factory);

export default currentBusinessUnit;