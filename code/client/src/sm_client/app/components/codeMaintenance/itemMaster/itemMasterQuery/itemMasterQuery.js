// LINT_TAG D31BAD2B0D860D3BF3D76F7BCB4DA30489D7FF55A4CEC6710570B538F71A618B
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