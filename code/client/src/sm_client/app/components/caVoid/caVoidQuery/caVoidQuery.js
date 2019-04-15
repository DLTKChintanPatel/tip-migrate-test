// LINT_TAG 41210FDB618A2A9504DC30C501E83C3D2A38E70FC7C796BBA00FF3C6F6A60D03
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';

import CaVoidQueryComponent from './caVoidQuery.component';
import CaVoidQueryService from './caVoidQuery.svc';

import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ReceiverFindForm from '../../common/receiverFindForm/receiverFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';
import correctiveActionFindForm from '../../common/correctiveActionFindForm/correctiveActionFindForm';

let cavoidquery = angular.module( 'cavoidquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common',
    'loginidfindform', 'workorderfindform', 'partnumberfindform', 'receiverfindform',
    'supplierfindform', 'commodityfindform','correctiveactionfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cavoid.cavoidquery', {
                //"abstract": true,
                "url":      '/cavoidquery',
                "template": '<cavoidquery></cavoidquery>'
            } );
    } )
    .directive( 'cavoidquery', CaVoidQueryComponent )
    .factory( 'caVoidQueryService', CaVoidQueryService.factory );
export default cavoidquery;