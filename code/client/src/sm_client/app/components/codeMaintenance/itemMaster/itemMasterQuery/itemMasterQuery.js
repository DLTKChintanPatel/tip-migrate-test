// LINT_TAG A14CA6CA119D8760A89BAE04243EA4836C918D94C6651BF28CBBA226F8AA25CF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
import TipqaUi from '../../../common/tipqaui/tipqaUi';

let itemMasterQuery = angular.module('itemMasterQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'operationfindform', 'processcodefindform',
    'partnumberfindform', 'customerfindform', 'productgroupfindform', 'productsubgroupfindform', 'routecodefindform',
    'partgroupfindform', 'commodityfindform', 'ui.sortable' //, 'adminuidrawer', 'tipqauicomponent'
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