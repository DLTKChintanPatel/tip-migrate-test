'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmJobTypeFormViewComponent from './tmJobTypeFormView.component';
import tmJobTypeFormViewService from './tmJobTypeFormView.svc';

let tmJobTypeFormView = angular.module('tmJobTypeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtype.tmjobtypeformview', {
                url: '/tmjobtypeformview',
                template: '<tmjobtypeformview></tmjobtypeformview>'
            });
    })
.directive('tmjobtypeformview', tmJobTypeFormViewComponent)
.factory('tmJobTypeFormViewService', tmJobTypeFormViewService.factory);

export default tmJobTypeFormView;