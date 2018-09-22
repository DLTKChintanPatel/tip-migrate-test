// LINT_TAG E050BB7E05E078FC8A6D37167444EC2A0F83009C00CCA35C33ADA72DCB5CCF68
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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