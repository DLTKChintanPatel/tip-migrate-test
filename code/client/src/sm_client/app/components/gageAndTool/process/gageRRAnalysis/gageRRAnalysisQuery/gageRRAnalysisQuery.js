// LINT_TAG 10122AAB19ADF4BB1827602D77F7032B1055277EA4B9DA719A4BA1D900184A08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import gageRRAnalysisQueryComponent from './gageRRAnalysisQuery.component';
import gageRRAnalysisQueryService from './gageRRAnalysisQuery.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import customerFindForm  from '../../../../common/customerFindForm/customerFindForm';
import assetNumberFindForm from '../../../../common/assetNumberFindForm/assetNumberFindForm';
import assetFamilyFindForm from '../../../../common/assetFamilyFindForm/assetFamilyFindForm';


let gageRRAnalysisQuery = angular.module('gageRRAnalysisQuery', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid', 'partnumberfindform', 'customerfindform','assetnumberfindform',
    'assetfamilyfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gagerranalysis.gagerranalysisquery', {
                url: '/gagerranalysisquery',
                template: '<gagerranalysisquery></gagerranalysisquery>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('gagerranalysisquery', gageRRAnalysisQueryComponent)
.factory('gageRRAnalysisQueryService', gageRRAnalysisQueryService.factory);

export default gageRRAnalysisQuery;