// LINT_TAG 719723F186BC112F36CD3630C7695C0DA08E2B52B24B92E23E25A9D4A77C2981
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import itemMasterQueryComponent from './itemMasterQuery.component';
import itemMasterQueryService from './itemMasterQuery.svc';
import productGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';
import productSubGroupFindForm from '../../../common/productSubGroupFindForm/productSubGroupFindForm';
import partGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let itemMasterQuery = angular.module('itemMasterQuery', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
    'partnumberfindform','customerfindform','productgroupfindform','productsubgroupfindform','routecodefindform',
    'partgroupfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterquery', {
                url: '/itemmasterquery',
                template: '<itemmasterquery></itemmasterquery>',
                params: {
                    accessType : null,  
                },
            });
    })
.directive('itemmasterquery', itemMasterQueryComponent)
.factory('itemMasterQueryService', itemMasterQueryService.factory);

export default itemMasterQuery;