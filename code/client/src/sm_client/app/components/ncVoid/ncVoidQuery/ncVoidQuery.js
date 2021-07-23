// LINT_TAG 940802BF86AA10AC0E830DFFCD2E3F0FE1C73DF93E71216E7110D8560A803B99
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';

import NcVoidQueryComponent from './ncVoidQuery.component';
import NcVoidQueryService from './ncVoidQuery.svc';

import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ReceiverFindForm from '../../common/receiverFindForm/receiverFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';
import ReAssigneeFIndForm from '../../common/reassigneeFindForm/reassigneeFindForm';

let ncvoidquery = angular.module( 'ncvoidquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common',
    'workorderfindform', 'partnumberfindform', 'receiverfindform',
    'supplierfindform', 'commodityfindform', ReAssigneeFIndForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncvoid.ncvoidquery', {
                //"abstract": true,
                "url":      '/ncvoidquery',
                "template": '<ncvoidquery></ncvoidquery>'
            } );
    } )
    .directive( 'ncvoidquery', NcVoidQueryComponent )
    .factory( 'ncVoidQueryService', NcVoidQueryService.factory );
export default ncvoidquery;