// LINT_TAG AC4DF74D251765558CC27D5F4E5F6E37B298E1EA481EA1990CDE9AB50186FB9A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import processCodeComponent from './processCode.component';
import 'angular-sanitize';
import processCodeService from './processCode.svc';
import processCodeQuery from './processCodeQuery/processCodeQuery';
import processCodeList from './processCodeList/processCodeList';
import processCodeFormView from './processCodeFormView/processCodeFormView';
import processCodeDomain from './processCode.domain';

import 'angular-ui-sortable';

let processCode = angular.module('processcode', [
    'ui.router',
    'ui.bootstrap',
    processCodeQuery.name,
    processCodeList.name,
    processCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.processcode', {
                abstract: false,
                url: '/processcode',
                params: {
                    accessType: null,
                },
                template: '<processcode></processcode>'
            });
    })
.directive('processcode', processCodeComponent)
.factory('processcodedomain', processCodeDomain.factory)
.factory('processcodeservice', processCodeService.factory)
export default processCode;