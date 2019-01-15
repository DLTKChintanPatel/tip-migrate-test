// LINT_TAG 13A06C33EA2A32F6EEDF754FD3A7CFF93327D5DB5AE9B9449333D3192D1C9299
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
// import Grid from '../../../grid/grid';
import riMasterRelationQueryComponent from './riMasterRelationQuery.component';
import riMasterRelationQueryService from './riMasterRelationQuery.svc';
// import operationFindForm from '../../../common/operationFindForm/operationFindForm';
// import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
// import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
// import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';

let riMasterRelationQuery = angular.module('riMasterRelationQuery', [
    'ui.router','dx','ngSanitize','app.common', 
    // 'grid',
    // 'operationfindform','processcodefindform',
    // 'partnumberfindform','customerfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation.rimasterrelationquery', {
                url: '/rimasterrelationquery',
                template: '<rimasterrelationquery></rimasterrelationquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('rimasterrelationquery', riMasterRelationQueryComponent)
.factory('riMasterRelationQueryService', riMasterRelationQueryService.factory);

export default riMasterRelationQuery;