// LINT_TAG D6EDD23094A906A044AE3AE4BC28EDC2A0BFD1034D98E84D0BEC2557EB89F824
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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