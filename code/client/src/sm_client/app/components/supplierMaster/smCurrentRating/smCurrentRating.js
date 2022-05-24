// LINT_TAG 680DC18019ACC3C998EE839799378C1CBA775B3D00AAA130EBA58B08DA9BFD1E
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smCurrentRatingComponent from './smCurrentRating.component';
import smCurrentRatingService from './smCurrentRating.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let smCurrentRating = angular.module('smcurrentrating', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smcurrentrating', {
                "url":      '/smcurrentrating',
                "template": '<smcurrentrating></smcurrentrating>',
                "params":   {
                    "smType": null   //Used on create of new CA
                },
            });
    })
    .directive('smcurrentrating', smCurrentRatingComponent)
    .factory('smCurrentRatingService', smCurrentRatingService.factory);

export default smCurrentRating;