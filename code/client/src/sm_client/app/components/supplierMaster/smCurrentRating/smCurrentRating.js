'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import smCurrentRatingComponent from './smCurrentRating.component';
import smCurrentRatingService from './smCurrentRating.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let smCurrentRating = angular.module('smCurrentRating', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smcurrentrating', {
                url: '/smcurrentrating',
                template: '<smcurrentrating></smcurrentrating>',
                params: { 
                    smType : null   //Used on create of new CA
                },
            });
    })
.directive('smcurrentrating', smCurrentRatingComponent)
.factory('smCurrentRatingService', smCurrentRatingService.factory);

export default smCurrentRating;