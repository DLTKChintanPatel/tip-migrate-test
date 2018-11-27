// LINT_TAG D2268E2BD63D90856BBC7CC7850585F8C2212BF37D7C7366012D0F79E5DABC7F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import procedureCodeComponent from './procedureCode.component';
import 'angular-sanitize';
import procedureCodeService from './procedureCode.svc';
import procedureCodeQuery from './procedureCodeQuery/procedureCodeQuery';
import procedureCodeList from './procedureCodeList/procedureCodeList';
import procedureCodeFormView from './procedureCodeFormView/procedureCodeFormView';
import procedureCodeDomain from './procedureCode.domain';
import 'angular-ui-sortable';

let procedureCode = angular.module('procedurecode', [
    'ui.router',
    'ui.bootstrap',
    procedureCodeQuery.name,
    procedureCodeList.name,
    procedureCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.procedurecode', {
                abstract: false,
                url: '/procedurecode',
                params: {
                    accessType: null,
                },
                template: '<procedurecode></procedurecode>'
            });
    })
.directive('procedurecode', procedureCodeComponent)
.factory('procedurecodedomain', procedureCodeDomain.factory)
.factory('procedurecodeservice', procedureCodeService.factory);
export default procedureCode;