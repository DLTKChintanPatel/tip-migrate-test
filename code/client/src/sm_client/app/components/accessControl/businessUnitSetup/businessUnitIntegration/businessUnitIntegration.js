// LINT_TAG B5DB69EE08E2E4CB0800C7D566123F3EA0D9FBE61C9C6F9A98A118880ED4D863
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitIntegrationComponent from './businessUnitIntegration.component';
import businessUnitIntegrationService from './businessUnitIntegration.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import reassigneeFIndForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

let businessUnitIntegration = angular.module('businessUnitIntegration', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable','reassigneefindform','skilllevelfindform'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration', {
                url: '/businessunitintegration',
                abstract: false,
                template: '<businessunitintegration></businessunitintegration>'
            });
    })
    .directive('businessunitintegration', businessUnitIntegrationComponent)
    .factory('businessUnitIntegrationService', businessUnitIntegrationService.factory);

export default businessUnitIntegration;