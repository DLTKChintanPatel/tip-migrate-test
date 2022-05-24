'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smCommodityComponent from './smCommodity.component';
import smCommodityService from './smCommodity.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let smCommodity = angular.module('smCommodity', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smcommodity', {
                url: '/smcommodity',
                template: '<smcommodity></smcommodity>'
            });
    })
.directive('smcommodity', smCommodityComponent)
.factory('smCommodityService', smCommodityService.factory);

export default smCommodity;