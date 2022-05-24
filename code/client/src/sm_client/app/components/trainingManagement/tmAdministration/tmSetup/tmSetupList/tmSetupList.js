'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../grid/grid';
import tmSetupListComponent from './tmSetupList.component';
import tmSetupListService from './tmSetupList.svc';

let tmSetupList = angular.module('tmSetupList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmsetup.tmsetuplist', {
                url: '/tmsetuplist',
                template: '<tmsetuplist></tmsetuplist>',
                params: {
                    accessType: null,
                    module: null
                },
            });
    })
.directive('tmsetuplist', tmSetupListComponent)
.factory('tmSetupListService', tmSetupListService.factory);

export default tmSetupList;