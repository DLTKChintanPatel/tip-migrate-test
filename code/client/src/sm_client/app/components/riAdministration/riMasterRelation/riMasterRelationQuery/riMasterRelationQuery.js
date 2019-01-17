// LINT_TAG 2EEF6D0B71143C73F11DB8A6A0E75CF541C187F0B13B03BBD2A88DBFC93401F6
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