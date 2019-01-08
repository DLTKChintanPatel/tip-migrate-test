// LINT_TAG 75EFCBB1691ECB7B4BBFEFAAF1503D8B356AEE0403E0ECD3E72F0F10C0C7FCD8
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