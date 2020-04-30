'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import smStatusUpdateComponent from './smStatusUpdate.component';
import smStatusUpdateService from './smStatusUpdate.svc';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let smStatusUpdate = angular.module('smStatusUpdate', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smstatusupdate', {
                url: '/smstatusupdate',
                template: '<smstatusupdate></smstatusupdate>'
            });
    })
.directive('smstatusupdate', smStatusUpdateComponent)
.factory('smStatusUpdateService', smStatusUpdateService.factory);

export default smStatusUpdate;