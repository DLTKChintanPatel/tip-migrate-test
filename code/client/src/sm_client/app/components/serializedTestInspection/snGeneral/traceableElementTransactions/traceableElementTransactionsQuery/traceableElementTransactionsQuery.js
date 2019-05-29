// LINT_TAG 87D5FB9D8266F94854D75ED0DB5F591F78BC457AA6BC5AEC53613569C22F996F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableElementTransactionsQueryComponent from './traceableElementTransactionsQuery.component';
import traceableElementTransactionsQueryService from './traceableElementTransactionsQuery.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import workOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';
import factoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import workCenterFind from '../../../../common/workCenterFind/workCenterFind';
import reassigneeFindForm from '../../../../common/reassigneeFindForm/reassigneeFindForm';
import routeCodeFindForm from '../../../../common/routeCodeFindForm/routeCodeFindForm';
import supplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import defectCodeFindForm from '../../../../common/defectCodeFindForm/defectCodeFindForm';
import nonconformanceFindForm from '../../../../common/nonconformanceFindForm/nonconformanceFindForm';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';

let traceableelementtransactionsquery = angular.module( 'traceableelementtransactionsquery', [
    'ui.router',
    'ui.bootstrap',
    'partnumberfindform', 'operationfindform', 'workorderfindform',
    'factoryfindform', 'workcenterfind', 'locationfindform', 'reassigneefindform',
    'routecodefindform', 'supplierfindform', 'defectcodefindform', 'nonconformancefindform', 'projectfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableelementtransactions.traceableelementtransactionsquery', {
                "url":      '/traceableelementtransactionsquery',
                "template": '<traceableelementtransactionsquery></traceableelementtransactionsquery>',
                "params":   {
                    "accessType": null,
                },
            } );
    } )
    .directive( 'traceableelementtransactionsquery', traceableElementTransactionsQueryComponent )
    .factory( 'traceableElementTransactionsQueryService', traceableElementTransactionsQueryService.factory );
export default traceableelementtransactionsquery;
