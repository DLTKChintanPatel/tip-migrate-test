// LINT_TAG ECD9E49A851931D93CDF45C1D4DAED8E23C30E1A0CBADE97CA0C48D82EF5BD7F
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
import defectCodeFindForm from '../../../../common/defectCodeFindForm/defectCodeFindForm';

let traceableelementtransactionsformview = angular.module( 'traceableelementtransactionsformview', [
    'ui.router',
    'ui.bootstrap',
    'partnumberfindform', 'operationfindform','workorderfindform',
    'factoryfindform','workcenterfind','locationfindform','supplierfindform','defectcodefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableelementtransactions.traceableelementtransactionsformview', {
                "url":      '/traceableelementtransactionsformview',
                "template": '<traceableelementtransactionsformview></traceableelementtransactionsformview>'
            } );
    } )
    .directive( 'traceableelementtransactionsformview', traceableElementTransactionsFormViewComponent )
    .factory( 'traceableElementTransactionsFormViewService', traceableElementTransactionsFormViewService.factory );
export default traceableelementtransactionsformview;
