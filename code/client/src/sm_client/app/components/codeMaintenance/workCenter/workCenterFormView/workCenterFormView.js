'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import workCenterFormViewComponent from './workCenterFormView.component';
import workCenterFormViewService from './workCenterFormView.svc';

let workCenterFormView = angular.module('workCenterFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workcenter.workcenterformview', {
                url: '/workcenterformview',
                template: '<workcenterformview></workcenterformview>'
            });
    })
.directive('workcenterformview', workCenterFormViewComponent)
.factory('workCenterFormViewService', workCenterFormViewService.factory);

export default workCenterFormView;