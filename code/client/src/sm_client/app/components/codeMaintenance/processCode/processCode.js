// LINT_TAG 3BF1D20F9D7C2AB0FD20236FD5AA75E229106F9C303818159870F02CA4AB25D4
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