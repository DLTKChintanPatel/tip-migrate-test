'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smPNCertsComponent from './smPNCerts.component';
import smPNCertsService from './smPNCerts.svc';

let smPNCerts = angular.module('smPNCerts', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smpncerts', {
                url: '/smpncerts',
                template: '<smpncerts></smpncerts>'
            });
    })
.directive('smpncerts', smPNCertsComponent)
.factory('smPNCertsService', smPNCertsService.factory);

export default smPNCerts;