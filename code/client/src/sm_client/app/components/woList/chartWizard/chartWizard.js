'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import chartWizardComponent from './chartWizard.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chartWizardService from './chartWizard.svc';
import Grid from '../../grid/grid';
// import domain from './chartWizard.domain';

let chartWizardModule = angular.module('chartWizard', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.wolist.chartWizard', {
                url: '/chartWizard',
                // parent: 'app.wolist',
                template: '<chartwizard></chartwizard>'
            });
    })
    .directive('chartwizard', chartWizardComponent)
    .factory('ChartWizardService', chartWizardService.factory);

export default chartWizardModule;
