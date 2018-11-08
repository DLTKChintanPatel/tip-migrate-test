// LINT_TAG B2E1DB8BBD71C8B1372282847C28233B8AD0BB348965A31D9DEE518E0F1FE794

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amProcessToCommonCritComponent from './amProcessToCommonCrit.component';
import amProcessToCommonCritService from './amProcessToCommonCrit.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amprocesstocommoncrit = angular.module('amprocesstocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amprocesstocommonrelation.amprocesstocommoncrit', {
                url: '/amprocesstocommoncrit',
                template: '<amprocesstocommoncrit></amprocesstocommoncrit>'
            });
    })
.directive('amprocesstocommoncrit', amProcessToCommonCritComponent)
.factory('amProcessToCommonCritService', amProcessToCommonCritService.factory);

export default amprocesstocommoncrit;