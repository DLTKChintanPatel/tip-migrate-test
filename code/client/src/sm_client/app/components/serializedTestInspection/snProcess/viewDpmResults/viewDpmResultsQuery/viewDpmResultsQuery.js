// LINT_TAG 10122AAB19ADF4BB1827602D77F7032B1055277EA4B9DA719A4BA1D900184A08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import viewDpmResultsQueryComponent from './viewDpmResultsQuery.component';
import viewDpmResultsQueryService from './viewDpmResultsQuery.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import operationFindForm from '../../../../common/operationFindForm/operationFindForm';
import partGroupFindForm from '../../../../common/partGroupFindForm/partGroupFindForm';


let viewDpmResultsQuery = angular.module('viewDpmResultsQuery', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid', 'partnumberfindform', 'operationfindform', 'partgroupfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewdpmresults.viewdpmresultsquery', {
                url: '/viewdpmresultsquery',
                template: '<viewdpmresultsquery></viewdpmresultsquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('viewdpmresultsquery', viewDpmResultsQueryComponent)
.factory('viewDpmResultsQueryService', viewDpmResultsQueryService.factory);

export default viewDpmResultsQuery;