// LINT_TAG E46D18A79760D619EB920A341221B67D0E54EDB9AA4545027D94F8E1897C35C4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import factoryCodeComponent from './factoryCode.component';
import 'angular-sanitize';
import factoryCodeService from './factoryCode.svc';
import factoryCodeQuery from './factoryCodeQuery/factoryCodeQuery';
import factoryCodeList from './factoryCodeList/factoryCodeList';
import factoryCodeFormView from './factoryCodeFormView/factoryCodeFormView';
import factoryCodeDomain from './factoryCode.domain';

import 'angular-ui-sortable';

let factoryCode = angular.module('factorycode', [
    'ui.router',
    'ui.bootstrap',
    factoryCodeQuery.name,
    factoryCodeList.name,
    factoryCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.factorycode', {
                abstract: false,
                url: '/factorycode',
                params: {
                    accessType: null,
                },
                template: '<factorycode></factorycode>'
            });
    })
.directive('factorycode', factoryCodeComponent)
.factory('factorycodedomain', factoryCodeDomain.factory)
.factory('factorycodeservice', factoryCodeService.factory)
export default factoryCode;
