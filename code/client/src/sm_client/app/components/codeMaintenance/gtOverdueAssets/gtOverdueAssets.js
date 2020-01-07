// LINT_TAG 530545E0D33560F22C955B36F3EE6FBE16D1178DBDF69DBF1440E08A3EA3100F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtOverdueAssetsComponent from './gtOverdueAssets.component';
import gtOverdueAssetsService from './gtOverdueAssets.svc';
import locationFindForm from '../../common/locationFindForm/locationFindForm';
import toolTypeFindForm from '../../common/toolTypeFindForm/toolTypeFindForm';
import stockRoomLocFindForm from '../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import stockRoomFindForm from '../../common/stockRoomFindForm/stockRoomFindForm';
import supplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';

let gtOverdueAssets = angular.module('app.gtoverdueassets', [
    'ui.router',
    'ui.bootstrap',
    locationFindForm.name,
    toolTypeFindForm.name,
    stockRoomLocFindForm.name,
    stockRoomFindForm.name,
    supplierFindForm.name,
    loginIdFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.gtoverdueassets', {
                "url": '/gtoverdueassets',
                "template": '<gtoverdueassets></gtoverdueassets>'
            });
    })
    .directive('gtoverdueassets', gtOverdueAssetsComponent)
    .factory('gtOverdueAssetsService', gtOverdueAssetsService.factory);
export default gtOverdueAssets;
