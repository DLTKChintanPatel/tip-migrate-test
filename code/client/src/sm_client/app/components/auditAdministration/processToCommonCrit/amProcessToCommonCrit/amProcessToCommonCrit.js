// LINT_TAG F2FCB3502D7DA693081F83022CA7C46925FDBE5CD72EAF2CE434A6C869A37DC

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