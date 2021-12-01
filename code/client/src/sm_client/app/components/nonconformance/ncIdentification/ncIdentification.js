// LINT_TAG 90DB9671FA30C9A0AE19567D92D4DD977CBDD9474E5E3C1405D03A224FCA3F9E
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import ncIdentificationService from './ncIdentification.svc';
import ncIdentificationComponent from './ncIdentification.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let ncIdentification = angular.module('ncIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncidentification', {
                "url":      '/ncidentification',
                "template": '<ncidentification></ncidentification>',
                "params":   {
                    "ncType":               null,   //Used on create of new NC
                    "ncsn":                 null,
                    "stateToReturn":        null,
                    "reverse":              false,
                    "isCreateFromOtherMod": false,
                    "ncDataInfo":           null,
                    "fromModule":           null,
                    "parentncsn":           null,
                    "goToApprovals":        false
                },
            });
    })
    .directive('ncidentification', ncIdentificationComponent)
    .factory('ncIdentificationService', ncIdentificationService.factory);

export default ncIdentification;
