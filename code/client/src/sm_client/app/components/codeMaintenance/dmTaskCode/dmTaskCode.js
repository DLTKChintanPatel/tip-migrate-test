// LINT_TAG C9060A106DAF18E909A20ADEB7146DA5036FE5C2E4BFF450A8A8BD554D9DB18F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmTaskCodeComponent from './dmTaskCode.component';
import 'angular-sanitize';
import dmTaskCodeService from './dmTaskCode.svc';
import dmTaskCodeQuery from './dmTaskCodeQuery/dmTaskCodeQuery';
import dmTaskCodeList from './dmTaskCodeList/dmTaskCodeList';
import dmTaskCodeFormView from './dmTaskCodeFormView/dmTaskCodeFormView';
import dmTaskCodeDomain from './dmTaskCode.domain';

import 'angular-ui-sortable';

let dmTaskCode = angular.module('app.dmtaskcode', [
    'ui.router',
    'ui.bootstrap',
    dmTaskCodeQuery.name,
    dmTaskCodeList.name,
    dmTaskCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmtaskcode', {
                abstract: false,
                url: '/dmtaskcode',
                params: {
                    accessType: null,
                },
                template: '<dmtaskcode></dmtaskcode>'
            });
    })
.directive('dmtaskcode', dmTaskCodeComponent)
.factory('dmtaskcodedomain', dmTaskCodeDomain.factory)
.factory('dmtaskcodeservice', dmTaskCodeService.factory)
export default dmTaskCode;