// LINT_TAG C65C77EA51BFE7C7C1E8A152B63CF9ED0BBBBBB244EB1C487FB8E16307806890
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmTrainingMethodFormViewComponent from './tmTrainingMethodFormView.component';
import tmTrainingMethodFormViewService from './tmTrainingMethodFormView.svc';

let tmTrainingMethodFormView = angular.module('tmTrainingMethodFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmtrainingmethod.tmtrainingmethodformview', {
                url: '/tmtrainingmethodformview',
                template: '<tmtrainingmethodformview></tmtrainingmethodformview>'
            });
    })
.directive('tmtrainingmethodformview', tmTrainingMethodFormViewComponent)
.factory('tmTrainingMethodFormViewService', tmTrainingMethodFormViewService.factory);

export default tmTrainingMethodFormView;