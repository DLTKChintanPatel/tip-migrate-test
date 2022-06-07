// LINT_TAG CD761539261AD870E67153B43CB00D293328B9C9F16C418196818C1E4EC6AC82
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import factoryCodeComponent from './factoryCode.component';
import 'angular-sanitize';
import factoryCodeService from './factoryCode.svc';
// import factoryCodeQuery from './factoryCodeQuery/factoryCodeQuery';
import factoryCodeList from './factoryCodeList/factoryCodeList';
// import factoryCodeFormView from './factoryCodeFormView/factoryCodeFormView';
import factoryCodeDomain from './factoryCode.domain';
import 'angular-ui-sortable';
import { FactoryCodeQuery } from './factoryCodeQuery/factoryCodeQuery.component';
import { FactoryCodeFormView } from './factoryCodeFormView/factoryCodeFormView.component';
import { downgradeComponent } from '@angular/upgrade/static';

let factoryCode = angular.module('factorycode', [
    'ui.router',
    'ui.bootstrap',
    // factoryCodeQuery.name,
    factoryCodeList.name,
    // factoryCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.factorycode', {
                "abstract": false,
                "url":      '/factorycode',
                "params":   {
                    "accessType": null,
                },
                "template": '<factorycode></factorycode>'
            });
    })
    .directive('factorycode', factoryCodeComponent)
    .directive('factorycodequery', downgradeComponent({ "component": FactoryCodeQuery }))
    .directive('factorycodeformview', downgradeComponent({ "component": FactoryCodeFormView }))
    .factory('factorycodedomain', factoryCodeDomain.factory)
    .factory('factorycodeservice', factoryCodeService.factory);
export default factoryCode;
