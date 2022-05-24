// LINT_TAG 11189E080AD8AE2EF0C7AB090219FEDFBD1E21ABF2D5CF7B3FF217223A75DFD4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmClassSchedulingComponent from './tmScheduling.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import tmSchedulingService from './tmScheduling.svc';
import 'angular-ui-sortable';
import Grid from './../../../../grid/grid';
import expiredSkillSearchForm from '../../../../common/expiredSkillSearchForm/expiredSkillSearchForm';

let tmScheduling = angular.module('tmscheduling', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', expiredSkillSearchForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmclassscheduling.tmscheduling', {
                "url":      '/tmscheduling',
                "template": '<tmscheduling></tmscheduling>'
            });
    })
    .directive('tmscheduling', tmClassSchedulingComponent)
    .factory('tmSchedulingService', tmSchedulingService.factory);

export default tmScheduling;
