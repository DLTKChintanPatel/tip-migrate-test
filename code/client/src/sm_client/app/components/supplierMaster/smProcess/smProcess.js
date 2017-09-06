'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smProcessComponent from './smProcess.component';
import smProcessService from './smProcess.svc';

let smProcess = angular.module('smProcess', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smprocess', {
                url: '/smprocess',
                template: '<smprocess></smprocess>'
            });
    })
.directive('smprocess', smProcessComponent)
.factory('smProcessService', smProcessService.factory);

export default smProcess;