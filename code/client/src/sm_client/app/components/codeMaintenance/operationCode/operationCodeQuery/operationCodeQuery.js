// LINT_TAG CD81558E3963143D1DADA5B04006E0D5CFC0A46992E5B509F4419E7CF8DD2478
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeQueryComponent from './operationCodeQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationCodeQueryService from './operationCodeQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import RouteCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let operationCodeQuery = angular.module('operationcodequery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', 'routecodefindform'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationcode.operationcodequery', {
                "url":      '/operationcodequery',
                "template": '<operationcodequery></operationcodequery>',
                "params":   {
                    "accessType":    null,
                    "operationCode": null,
                    "planNumber":    null,
                    "planRevision":  null
                },
            });
    })
    .directive('operationcodequery', operationCodeQueryComponent)
    .factory('operationCodeQueryService', operationCodeQueryService.factory);

export default operationCodeQuery;