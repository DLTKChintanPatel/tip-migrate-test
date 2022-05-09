// LINT_TAG 17A9016DDDE33B71259BCF5609507B6196E32FDE604A3DDC2AE660047112A6D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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