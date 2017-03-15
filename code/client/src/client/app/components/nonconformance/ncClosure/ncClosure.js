'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncClosureComponent from './ncClosure.component';
import ncClosureService from './ncClosure.service'
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let ncClosureModule = angular.module('ncClosure', [
    'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncclosure', {
                url: '/ncclosure',
                params: {
                    nonconformanceListDto: null,
                    taskPlanComplete: null,
                    closureComments: null,
                    originalClosureComments: null,
                    readOnly: false
                },
                template: '<ncclosure></ncclosure>'
            });
    })
    .directive('ncclosure', ncClosureComponent)
    .factory('ncClosureService', ncClosureService.factory);

export default ncClosureModule;

