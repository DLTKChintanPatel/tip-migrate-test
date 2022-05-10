'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import sfeTestInspectNcCreateComponent from './sfeTestInspectNcCreate.component';
import sfeTestInspectNcCreateService from './sfeTestInspectNcCreate.svc';

let sfeTestInspectNcCreateModule = angular.module('sfetestinspectnccreate', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate', {
                url: '/sfetestinspectnccreate',
                params: { data: null },       
                template: '<sfetestinspectnccreate></sfetestinspectnccreate>'
            });
    })
.directive('sfetestinspectnccreate', sfeTestInspectNcCreateComponent)
.factory('sfeTestInspectNcCreateService', sfeTestInspectNcCreateService.factory);

export default sfeTestInspectNcCreateModule;
