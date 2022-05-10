// LINT_TAG EC07DB6EBF96B4BE1E0C763799946CA5BF0A556AA19EB9E6D6DDFABEF5803412
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ncIdentificationService from './ncIdentification.svc';
import ncIdentificationComponent from './ncIdentification.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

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
