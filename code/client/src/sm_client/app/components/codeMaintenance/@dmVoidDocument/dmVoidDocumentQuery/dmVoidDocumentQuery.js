// LINT_TAG 63EB9CE19BB01F66FAEE38FB7AD419310A23CE115368984CF4A94F5C487FBB81
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';

import DMVoidDocumentQueryComponent from './dmVoidDocumentQuery.component';
import DMVoidDocumentQueryService from './dmVoidDocumentQuery.svc';

//import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
//import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
//import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
//import ReceiverFindForm from '../../common/receiverFindForm/receiverFindForm';
//import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
//import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';

let dmvoiddocumentquery = angular.module( 'dmvoiddocumentquery', [
    'ui.router', 'ui.bootstrap', 'ngSanitize', 'app.common',
    'loginidfindform', 'workorderfindform', 'partnumberfindform', 'receiverfindform',
    'supplierfindform', 'commodityfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmvoiddocument.dmvoiddocumentquery', {
                //"abstract": true,
                "url":      '/dmvoiddocumentquery',
                "template": '<dmvoiddocumentquery></dmvoiddocumentquery>'
            } );
    } )
    .directive( 'dmvoiddocumentquery', DMVoidDocumentQueryComponent )
    .factory( 'dmVoidDocumentQueryService', DMVoidDocumentQueryService.factory );
export default dmvoiddocumentquery;