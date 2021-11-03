// LINT_TAG 51B2F24B540715346A23E8ED1278FC4F9A1DCDD6184A1953773883C27D8E630F
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import consumableItemQueryService from './consumableItemQuery.svc';
import consumableItemQueryComponent from './consumableItemQuery.component';
import assetCategoryFindForm from '../../../../common/assetCategoryFindForm/assetCategoryFindForm';
import manufacturerFindForm from '../../../../common/manufacturerFindForm/manufacturerFindForm';

let consumableItemQuery = angular.module('consumableItemQuery', [
    'ui.router',
    'ui.bootstrap',
    assetCategoryFindForm.name,
    manufacturerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.consumableitem.consumableitemquery', {
                "url":      '/consumableitemquery',
                "template": '<consumableitemquery></consumableitemquery>'
            });
    })
    .directive('consumableitemquery', consumableItemQueryComponent)
    .factory('consumableItemQueryService', consumableItemQueryService.factory);

export default consumableItemQuery;