// LINT_TAG CEF8CBBE9124C4BF28A79DB46D9D724B83088CF482D19D9ADB38A81E7725D4F2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import itemMasterQueryComponent from './itemMasterQuery.component';
import itemMasterQueryService from './itemMasterQuery.svc';
import productGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';
import productSubGroupFindForm from '../../../common/productSubGroupFindForm/productSubGroupFindForm';
import partGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import commodityFindForm from '../../../common/commodityFindForm/commodityFindForm';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';

let itemMasterQuery = angular.module('itemMasterQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'operationfindform', 'processcodefindform',
    'partnumberfindform', 'customerfindform', 'productgroupfindform', 'productsubgroupfindform', 'routecodefindform',
    'partgroupfindform', 'commodityfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterquery', {
                "url":      '/itemmasterquery',
                "template": '<itemmasterquery></itemmasterquery>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('itemmasterquery', itemMasterQueryComponent)
    .factory('itemMasterQueryService', itemMasterQueryService.factory);

export default itemMasterQuery;