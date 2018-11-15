// LINT_TAG 98F64E78E365A0782D2E95A084924D7AFDFF57AA471DB312D4A0E6F68A66615E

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