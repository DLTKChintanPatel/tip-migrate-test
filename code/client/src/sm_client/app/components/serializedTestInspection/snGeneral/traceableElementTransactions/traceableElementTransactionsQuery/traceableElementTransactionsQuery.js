// LINT_TAG DF54F8EF44E6535FF6C3F05233FE7228CBCC48BEFD4E9B53937E4BB578BBAAE1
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
import workShiftFindFormModule from '../../../../common/workShiftFindForm/workShiftFindForm';

let traceableelementtransactionsquery = angular.module( 'traceableelementtransactionsquery', [
    'ui.router',
    'ui.bootstrap',
    'partnumberfindform', 'operationfindform', 'workorderfindform',
    'factoryfindform', 'workcenterfind', 'locationfindform', 'reassigneefindform',
    'routecodefindform', 'supplierfindform', 'defectcodefindform', 'nonconformancefindform', 'projectfindform',
    workShiftFindFormModule.name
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
