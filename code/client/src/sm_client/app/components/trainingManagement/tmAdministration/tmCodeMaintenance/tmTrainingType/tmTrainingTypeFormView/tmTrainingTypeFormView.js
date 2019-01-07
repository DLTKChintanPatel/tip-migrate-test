// LINT_TAG 6C6E0F2615ED47E17A138700341E40A46F55FB0550358A533AFA04ECA1387E1E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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