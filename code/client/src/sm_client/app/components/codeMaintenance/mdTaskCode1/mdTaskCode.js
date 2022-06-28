// LINT_TAG C33BE783D3293CE1A824E453F53454AE2554CCFEEBCEEA01258C2CB5B2FD2F45
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import mdTaskCodeComponent from './mdTaskCode.component';
import 'angular-sanitize';
import mdTaskCodeService from './mdTaskCode.svc';
import mdTaskCodeQuery from './mdTaskCodeQuery/mdTaskCodeQuery';
import mdTaskCodeList from './mdTaskCodeList/mdTaskCodeList';
import mdTaskCodeFormView from './mdTaskCodeFormView/mdTaskCodeFormView';
import mdTaskCodeDomain from './mdTaskCode.domain';

import 'angular-ui-sortable';

let mdTaskCode = angular.module('app.codemaintenance.mdTaskCode', [
    'ui.router',
    'ui.bootstrap',
    mdTaskCodeQuery.name,
    mdTaskCodeList.name,
    mdTaskCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.mdtaskcode', {
                abstract: false,
                url: '/mdtaskcode',
                template: '<mdtaskcode></mdtaskcode>'
            });
    })
.directive('mdtaskcode', mdTaskCodeComponent)
.factory('mdTaskCodeDomain', mdTaskCodeDomain.factory)
.factory('mdTaskCodeService', mdTaskCodeService.factory)
export default mdTaskCode;