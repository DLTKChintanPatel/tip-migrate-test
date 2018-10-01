// LINT_TAG 1DA180772DC3771FA06F8119FEEB8F1531E97C502FBB50448120C97DF4D95DC0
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