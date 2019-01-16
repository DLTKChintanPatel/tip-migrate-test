// LINT_TAG 13A06C33EA2A32F6EEDF754FD3A7CFF93327D5DB5AE9B9449333D3192D1C9299
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import riMasterRelationQueryComponent from './riMasterRelationQuery.component';
import riMasterRelationQueryService from './riMasterRelationQuery.svc';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm'
import  manufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';
import  partFamilyFindForm  from '../../../common/partFamilyFindForm/partFamilyFindForm';
import supplierFindForm  from '../../../common/supplierFindForm/supplierFindForm';
import loginIdFindForm  from '../../../common/loginIdFindForm/loginIdFindForm';

let riMasterRelationQuery = angular.module('riMasterRelationQuery', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid',
    'partnumberfindform',
    'manufacturerfindform',
    'partFamilyfindform',
    'supplierfindform',
    'loginidfindform'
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