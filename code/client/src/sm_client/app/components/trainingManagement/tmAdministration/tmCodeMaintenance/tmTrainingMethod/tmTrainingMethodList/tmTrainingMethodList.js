// LINT_TAG 5CD3CCA7B9BA05C50331E681E283878BEA6484D8B3E8C7107CF46EE4D8DA200A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmTrainingMethodListComponent from './tmTrainingMethodList.component';
import tmTrainingMethodListService from './tmTrainingMethodList.svc';

let tmTrainingMethodList = angular.module('tmTrainingMethodList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmtrainingmethod.tmtrainingmethodlist', {
                url: '/tmtrainingmethodlist',
                template: '<tmtrainingmethodlist></tmtrainingmethodlist>'
            });
    })
.directive('tmtrainingmethodlist', tmTrainingMethodListComponent)
.factory('tmTrainingMethodListService', tmTrainingMethodListService.factory);

export default tmTrainingMethodList;