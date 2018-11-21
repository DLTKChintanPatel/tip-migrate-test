// LINT_TAG 90FE5599059FE337841C2ED6AA5D7479AE0BDA855DD163E47BAC5A38E5D63F14
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeCriteriaComponent from './amTypeCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let amTypeCriteriaModule = angular.module('app.amtype.amtypecriteria', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypecriteria', {
                url: '/amtypecriteria',
                template: '<amtypecriteria></amtypecriteria>'
            });
    })
.directive('amtypecriteria', amTypeCriteriaComponent);

export default amTypeCriteriaModule;
