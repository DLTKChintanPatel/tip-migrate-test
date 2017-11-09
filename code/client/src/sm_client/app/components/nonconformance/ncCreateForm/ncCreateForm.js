'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncCreateFormComponent from './ncCreateForm.component';
import ncCreateFormService from './ncCreateForm.svc';

let ncCreateForm = angular.module('ncCreateForm', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nccreateform', {
                url: '/nccreateform',
                template: '<nccreateform></nccreateform>'
            });
    })
.directive('nccreateform', ncCreateFormComponent)
.factory('ncCreateFormService', ncCreateFormService.factory);

export default ncCreateForm;