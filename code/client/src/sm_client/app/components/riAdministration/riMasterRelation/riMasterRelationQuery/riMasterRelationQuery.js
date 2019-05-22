// LINT_TAG D2795FE39EF304B1BBE80769678B884ABF871A36606AF2D1F8A91FA6A56DBF89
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
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import  manufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';
import  partFamilyFindForm  from '../../../common/partFamilyFindForm/partFamilyFindForm';
import supplierFindForm  from '../../../common/supplierFindForm/supplierFindForm';
import loginIdFindForm  from '../../../common/loginIdFindForm/loginIdFindForm';
import partCriticalityFindForm from '../../../common/partCriticalityFindForm/partCriticalityFindForm';

let riMasterRelationQuery = angular.module('riMasterRelationQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    'grid',
    'partnumberfindform',
    'manufacturerfindform',
    'partFamilyfindform',
    'supplierfindform',
    'loginidfindform',
    partCriticalityFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation.rimasterrelationquery', {
                "url":      '/rimasterrelationquery',
                "template": '<rimasterrelationquery></rimasterrelationquery>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('rimasterrelationquery', riMasterRelationQueryComponent)
    .factory('riMasterRelationQueryService', riMasterRelationQueryService.factory);

export default riMasterRelationQuery;