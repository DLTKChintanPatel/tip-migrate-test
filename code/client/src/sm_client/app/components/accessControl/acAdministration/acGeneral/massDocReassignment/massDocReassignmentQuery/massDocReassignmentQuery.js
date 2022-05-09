// LINT_TAG 10122AAB19ADF4BB1827602D77F7032B1055277EA4B9DA719A4BA1D900184A08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
// import Grid from '../../../../../grid/grid';
import massDocReassignmentQueryComponent from './massDocReassignmentQuery.component';
import massDocReassignmentQueryService from './massDocReassignmentQuery.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
import reassigneeFindForm from '../../../../../common/reassigneeFindForm/reassigneeFindForm';


let massDocReassignmentQuery = angular.module('massDocReassignmentQuery', [
    'ui.router','dx','ngSanitize','app.common', loginIdFindForm.name, reassigneeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.massdocreassignment.massdocreassignmentquery', {
                url: '/massdocreassignmentquery',
                template: '<massdocreassignmentquery></massdocreassignmentquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('massdocreassignmentquery', massDocReassignmentQueryComponent)
.factory('massDocReassignmentQueryService', massDocReassignmentQueryService.factory);

export default massDocReassignmentQuery;