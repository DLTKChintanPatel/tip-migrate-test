// LINT_TAG B8A62C8D1BB24F00AA883B7AC624D8F5EDFE29F12465E73C36B8B14E4706A367
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
                    "ncType":        null,   //Used on create of new NC
                    "ncsn":          null,
                    "stateToReturn": null
                },
            });
    })
    .directive('ncidentification', ncIdentificationComponent)
    .factory('ncIdentificationService', ncIdentificationService.factory);

export default ncIdentification;