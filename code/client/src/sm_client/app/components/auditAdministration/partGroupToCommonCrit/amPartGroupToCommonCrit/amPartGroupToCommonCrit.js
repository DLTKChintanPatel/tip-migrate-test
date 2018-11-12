// LINT_TAG 286E41950663057CC0ECD45BB1EA62F7DF2EB17308F42581054C40327FB4A297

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