// LINT_TAG 2160FE4069D2295DAFDB7BEB0836A7957AB65A0D4DC15DB86D53F8CCAEDF76BD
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

let ncvoidquery = angular.module( 'ncvoidquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common',
    'workorderfindform', 'partnumberfindform', 'receiverfindform',
    'supplierfindform', 'commodityfindform'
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