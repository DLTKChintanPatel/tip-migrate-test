// LINT_TAG 6F4C39E09333BA502265A3D177AD039BF0090E1019D15E2ED8E19F88527679C7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import traceableElementTransactionsFormViewComponent from './traceableElementTransactionsFormView.component';
import traceableElementTransactionsFormViewService from './traceableElementTransactionsFormView.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import workOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';
import factoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import workCenterFind from '../../../../common/workCenterFind/workCenterFind';
import supplierFindForm from '../../../../common/supplierFindForm/supplierFindForm';
import DefectcodefindformModule from '../../../../common/defectCodeFindForm/defectCodeFindForm';
import workShiftFindFormModule from '../../../../common/workShiftFindForm/workShiftFindForm';

let traceableelementtransactionsformview = angular.module( 'traceableelementtransactionsformview', [
    'ui.router',
    'ui.bootstrap',
    'partnumberfindform', 'operationfindform', 'workorderfindform',
    'factoryfindform', 'workcenterfind', 'locationfindform', 'supplierfindform', DefectcodefindformModule.name,
    workShiftFindFormModule.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableelementtransactions.traceableelementtransactionsformview', {
                "url":      '/traceableelementtransactionsformview',
                "template": '<traceableelementtransactionsformview></traceableelementtransactionsformview>',
                "params":   {
                    "ncsn": null
                },
            } );
    } )
    .directive( 'traceableelementtransactionsformview', traceableElementTransactionsFormViewComponent )
    .factory( 'traceableElementTransactionsFormViewService', traceableElementTransactionsFormViewService.factory );
export default traceableelementtransactionsformview;
