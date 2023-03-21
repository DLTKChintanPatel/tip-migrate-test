// LINT_TAG FC676434E5553543DE2A9FFA3178788F05AB2622A067666A73EC5C4CE6A94629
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
import reassigneeFindFormModule from '../../../../common/reassigneeFindForm/reassigneeFindForm';
import routeCodeFindForm from '../../../../common/routeCodeFindForm/routeCodeFindForm';
import supplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import DefectcodefindformModule from '../../../../common/defectCodeFindForm/defectCodeFindForm';
import nonconformanceFindForm from '../../../../common/nonconformanceFindForm/nonconformanceFindForm';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';
import workShiftFindFormModule from '../../../../common/workShiftFindForm/workShiftFindForm';
import assetNumberFindForm from '../../../../common/assetNumberFindForm/assetNumberFindForm';

let traceableelementtransactionsquery = angular.module( 'traceableelementtransactionsquery', [
    'ui.router',
    'ui.bootstrap',
    'partnumberfindform', 'operationfindform', 'workorderfindform',
    'factoryfindform', 'workcenterfind', 'locationfindform', reassigneeFindFormModule.name,
    'routecodefindform', 'supplierfindform', DefectcodefindformModule.name, 'nonconformancefindform', 'projectfindform',
    workShiftFindFormModule.name, assetNumberFindForm.name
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
