'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smRatingHistoryComponent from './smRatingHistory.component';
import smRatingHistoryService from './smRatingHistory.svc';

let smRatingHistory = angular.module('smRatingHistory', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smratinghistory', {
                url: '/smratinghistory',
                template: '<smratinghistory></smratinghistory>'
            });
    })
.directive('smratinghistory', smRatingHistoryComponent)
.factory('smRatingHistoryService', smRatingHistoryService.factory);

export default smRatingHistory;