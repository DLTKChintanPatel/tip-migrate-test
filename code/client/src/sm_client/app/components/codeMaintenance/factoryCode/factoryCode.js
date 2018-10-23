// LINT_TAG C1EF82D85A130C3E3BB7ABDDE95A8D1B385FC5D0F1462B4A2941C90D118D528C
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
