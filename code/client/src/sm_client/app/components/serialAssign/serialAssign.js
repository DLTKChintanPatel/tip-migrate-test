// LINT_TAG 850909E99CE425F8073E82E74B69C7F1A380140067A5865EADD52B3CB3150B3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../grid/grid';
import serialAssignComponent from './serialAssign.component';
import serialAssignService from './serialAssign.svc';
import TipqaUi from '../common/tipqaUi/tipqaUi';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../common/customerFindForm/customerFindForm';
import OperationFindForm from '../common/operationFindForm/operationFindForm';

let serialAssign = angular.module( 'serialAssign', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'partnumberfindform',
    'workorderfindform', 'customerfindform', 'operationfindform', 'tipqauicomponent'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'serialassign', {
                "url":      '/serialassign',
                "template": '<serialassign></serialassign>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive( 'serialassign', serialAssignComponent )
    .factory( 'serialAssignService', serialAssignService.factory );

export default serialAssign;