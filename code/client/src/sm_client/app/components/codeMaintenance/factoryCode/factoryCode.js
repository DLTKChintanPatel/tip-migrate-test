// LINT_TAG 17FF78E5D371C1C3B7E7EF241572DEC6522DA7A47BAA969584D22BBD97AD06BD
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
