// LINT_TAG CCB812FDF849D865C2C2E55079EB180E2439DE6246D0FB1D11C7611E1C2C7F2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import federalSupplyCodeComponent from './federalSupplyCode.component';
import 'angular-sanitize';
import federalSupplyCodeService from './federalSupplyCode.svc';
import federalSupplyCodeQuery from './federalSupplyCodeQuery/federalSupplyCodeQuery';
import federalSupplyCodeList from './federalSupplyCodeList/federalSupplyCodeList';
import federalSupplyCodeFormView from './federalSupplyCodeFormView/federalSupplyCodeFormView';
import federalSupplyCodeDomain from './federalSupplyCode.domain';
import 'angular-ui-sortable';

let federalSupplyCode = angular.module('federalsupplycode', [
    'ui.router',
    'ui.bootstrap',
    federalSupplyCodeQuery.name,
    federalSupplyCodeList.name,
    federalSupplyCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.federalsupplycode', {
                abstract: false,
                url: '/federalsupplycode',
                params: {
                    accessType: null,
                },
                template: '<federalsupplycode></federalsupplycode>'
            });
    })
.directive('federalsupplycode', federalSupplyCodeComponent)
.factory('federalsupplycodedomain', federalSupplyCodeDomain.factory)
.factory('federalsupplycodeservice', federalSupplyCodeService.factory);
export default federalSupplyCode;