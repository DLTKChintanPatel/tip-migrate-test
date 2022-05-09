// LINT_TAG 4D5A4B7F2AB1AC2E13EA0C7BA16CCBADC1E02CC103E248A1B9AF7FF95CA84A18
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import itemMasterIntegrationComponent from './itemMasterIntegration.component';
import itemMasterIntegrationService from './itemMasterIntegration.svc';
import countryCodeFindForm from '../../../common/countryCodeFindForm/countryCodeFindForm';
import desginAuthorityFindForm from '../../../common/designAuthorityFindForm/designAuthorityFindForm';

let itemMasterIntegration = angular.module('itemMasterIntegration', [
    'ui.router','dx','ngSanitize','app.common', 'grid','countrycodefindform','designauthorityfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterintegration', {
                url: '/itemmasterintegration',
                template: '<itemmasterintegration></itemmasterintegration>',
            });
    })
.directive('itemmasterintegration', itemMasterIntegrationComponent)
.factory('itemMasterIntegrationService', itemMasterIntegrationService.factory);

export default itemMasterIntegration;