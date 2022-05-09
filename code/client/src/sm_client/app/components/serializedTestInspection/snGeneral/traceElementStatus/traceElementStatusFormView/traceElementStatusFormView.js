// LINT_TAG 10122AAB19ADF4BB1827602D77F7032B1055277EA4B9DA719A4BA1D900184A08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import traceElementStatusFormViewComponent from './traceElementStatusFormView.component';
import traceElementStatusFormViewService from './traceElementStatusFormView.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import workOrderFindForm from '../../../../common/workOrderFindForm/workOrderFindForm';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';
import factoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import locationFindForm from '../../../../common/locationFindForm/locationFindForm';
import workCenterFind from '../../../../common/workCenterFind/workCenterFind';


let traceElementStatusFormView = angular.module('traceElementStatusFormView', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid', 'partnumberfindform', 'operationfindform','workorderfindform','factoryfindform','workcenterfind','locationfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceelementstatus.traceelementstatusformview', {
                url: '/traceelementstatusformview',
                template: '<traceelementstatusformview></traceelementstatusformview>'
            });
    })
.directive('traceelementstatusformview', traceElementStatusFormViewComponent)
.factory('traceElementStatusFormViewService', traceElementStatusFormViewService.factory);

export default traceElementStatusFormView;