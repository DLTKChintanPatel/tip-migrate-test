'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncTaskPlanComponent from './ncTaskPlan.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import NcTaskPlanService from './ncTaskPlan.svc'

let ncTaskPlanModule = angular.module('ncTaskPlan', [
        'ui.router', 'ui.bootstrap'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nctaskplan', {
                url: '/nctaskplan',
                template: '<nctaskplan></nctaskplan>',
                params: {
                    nonconformCloseResponseDto: null,
                    nonconformanceListDto: null,
                    isViewOnly: false,
                    closureComments: null, 
                    originalClosureComments: null,
                    ncLetter: null,
                    ncLineNumber: null
                }
            });
    })
    .directive('nctaskplan', ncTaskPlanComponent)
    .factory('ncTaskPlanService', NcTaskPlanService.factory);

export default ncTaskPlanModule;
