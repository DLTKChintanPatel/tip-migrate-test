// LINT_TAG 3739E70743A3834BFC6ABA219E9CF5030A823507B0EEB7B64ACF12F4A1716C58

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amPartGroupToCommonCritComponent from './amPartGroupToCommonCrit.component';
import amPartGroupToCommonCritService from './amPartGroupToCommonCrit.svc';
import 'angular-ui-sortable';

let ampartgrouptocommoncrit = angular.module('ampartgrouptocommoncrit', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ampartgrouptocommonrelation.ampartgrouptocommoncrit', {
                url: '/ampartgrouptocommoncrit',
                template: '<ampartgrouptocommoncrit></ampartgrouptocommoncrit>'
            });
    })
.directive('ampartgrouptocommoncrit', amPartGroupToCommonCritComponent)
.factory('amPartGroupToCommonCritService', amPartGroupToCommonCritService.factory);

export default ampartgrouptocommoncrit;