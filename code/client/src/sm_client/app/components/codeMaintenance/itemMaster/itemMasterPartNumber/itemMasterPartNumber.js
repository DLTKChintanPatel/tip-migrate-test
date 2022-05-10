// LINT_TAG 9ECAC42820543AE2AEF8C02A3F2FBE256371BB545881410A272898125F2F6C76
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import itemMasterPartNumberComponent from './itemMasterPartNumber.component';
import itemMasterPartNumberService from './itemMasterPartNumber.svc';
import productGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';
import productSubGroupFindForm from '../../../common/productSubGroupFindForm/productSubGroupFindForm';
import partGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import commodityFindForm from '../../../common/commodityFindForm/commodityFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaui/tipqaUi';

let itemMasterPartNumber = angular.module('itemMasterPartNumber', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'operationfindform', 'processcodefindform',
    'partnumberfindform', 'customerfindform', 'productgroupfindform', 'productsubgroupfindform', 'routecodefindform',
    'partgroupfindform', 'commodityfindform', 'infodrilldownform', 'ui.sortable' //, 'adminuidrawer', 'tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterpartnumber', {
                "url":      '/itemmasterpartnumber',
                "template": '<itemmasterpartnumber></itemmasterpartnumber>',
            });
    })
    .directive('itemmasterpartnumber', itemMasterPartNumberComponent)
    .factory('itemMasterPartNumberService', itemMasterPartNumberService.factory);

export default itemMasterPartNumber;