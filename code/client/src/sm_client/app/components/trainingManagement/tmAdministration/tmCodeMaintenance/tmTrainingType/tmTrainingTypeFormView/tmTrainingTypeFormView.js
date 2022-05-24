// LINT_TAG CE6769F32236EA798157428DCCF29306589ED81D97F70A3BBBB7A23C8FF378AF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmTrainingTypeFormViewComponent from './tmTrainingTypeFormView.component';
import tmTrainingTypeFormViewService from './tmTrainingTypeFormView.svc';

let tmTrainingTypeFormView = angular.module('tmTrainingTypeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmtrainingtype.tmtrainingtypeformview', {
                url: '/tmtrainingtypeformview',
                template: '<tmtrainingtypeformview></tmtrainingtypeformview>'
            });
    })
.directive('tmtrainingtypeformview', tmTrainingTypeFormViewComponent)
.factory('tmTrainingTypeFormViewService', tmTrainingTypeFormViewService.factory);

export default tmTrainingTypeFormView;