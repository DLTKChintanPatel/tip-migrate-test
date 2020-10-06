// LINT_TAG 746E5E14792C10DA0D47D57A65EB19EF37CDB631C9A6187EDC6F3B68351472B7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import letterDistributionComponent from './letterDistribution.component';
import letterDistributionService from './letterDistribution.svc';
import letterDistributionDomain from './letterDistribution.domain';
import letterDistributionQuery from './letterDistributionQuery/letterDistributionQuery';
import letterDistributionList from './letterDistributionList/letterDistributionList';
import letterDistributionFormView from './letterDistributionFormView/letterDistributionFormView';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let letterDistribution = angular.module('letterDistribution', [
    'ui.router',
    'ui.bootstrap',
    letterDistributionQuery.name,
    letterDistributionList.name,
    letterDistributionFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.letterdistribution', {
                "abstract": true,
                "url":      '/letterdistribution',
                "template": '<letterdistribution></letterdistribution>'
            });
    })
    .directive('letterdistribution', letterDistributionComponent)
    .factory('letterDistributionDomain', letterDistributionDomain.factory)
    .factory('letterDistributionService', letterDistributionService.factory);
export default letterDistribution;