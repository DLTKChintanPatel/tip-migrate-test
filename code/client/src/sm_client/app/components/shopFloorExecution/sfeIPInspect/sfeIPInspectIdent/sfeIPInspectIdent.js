// LINT_TAG D57049805700E424F892686F18FA857FF52BD388DEE6DDC220B9B6B368BC16D5
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipInspectIdentService from '../../../ipInspect/ipInspectIdent/ipInspectIdent.svc';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import CommodityFindForm from '../../../common/commodityFindForm/commodityFindForm';
import PartGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';
import ProductGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';
import ProductSubGroupFindForm from '../../../common/productSubGroupFindForm/productSubGroupFindForm';
import ProgramFindForm from '../../../common/programFindForm/programFindForm';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import WorkCenterFindForm from '../../../common/workCenterFind/workCenterFind';
import ContractFindForm from '../../../common/contractFindForm/contractFindForm';
import ProjectFindForm from '../../../common/projectFindForm/projectFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
import alternatePartFindForm from '../../../common/alternatePartFindForm/alternatePartFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import dataSegmentFindForm from '../../../common/dataSegmentFindForm/dataSegmentFindForm';
import partCriticalityFindForm from '../../../common/partCriticalityFindForm/partCriticalityFindForm';
import fracasIdentifierFindForm from '../../../common/fracasIdentifierFindForm/fracasIdentifierFindForm';

import controller from '../../../ipInspect/ipInspectIdent/ipInspectIdent.controller';
import template from '../../../ipInspect/ipInspectIdent/ipInspectIdent.html-modified.js';

let ipInspectIdentComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipInspectIdent = angular.module( 'sfeipinspectident', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'programfindform', 'loginidfindform',
    'partnumberfindform', 'commodityfindform', 'partgroupfindform', ProductGroupFindForm.name,
    'productsubgroupfindform', 'customerfindform', 'workorderfindform', WorkCenterFindForm.name,
    'projectfindform', 'contractfindform', 'infodrilldownform', 'datasegmentfindform',
    alternatePartFindForm.name, fracasIdentifierFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipinspectident', {
                "url":      '/sfeipinspectident',
                "template": '<sfeipinspectident></sfeipinspectident>'
            } );
    } )
    .directive( 'sfeipinspectident', ipInspectIdentComponent )
    .factory( 'ipInspectIdentService', ipInspectIdentService.factory );

export default ipInspectIdent;
