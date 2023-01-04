// LINT_TAG BAD068524AE63B44400F24F6FFAC664DDA9BA3533A0072D40E105634F6FA0079
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../grid/grid';
import serialAssignComponent from './serialAssign.component';
import serialAssignService from './serialAssign.svc';
import TipqaUi from '../common/tipqaui/tipqaUi';
import WorkOrderFindForm from '../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../common/customerFindForm/customerFindForm';
import OperationFindForm from '../common/operationFindForm/operationFindForm';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import ZoomMemoForm from '../common/zoomMemoForm/zoomMemoForm';

let serialAssign = angular.module( 'app.serialAssign', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'partnumberfindform',
    'workorderfindform', 'customerfindform', 'operationfindform', 'tipqauicomponent',
    messageDialogBox.name, ZoomMemoForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.serialassign', {
                "url":      '/serialassign',
                "template": '<serialassign></serialassign>',
                "params":   {
                    "accessType": null,
                },
            } );
    } )
    .directive( 'serialassign', serialAssignComponent )
    .factory( 'serialAssignService', serialAssignService.factory );

export default serialAssign;
