// LINT_TAG E7B9F61FE88B2DE234B8DE8CEF2FB6B4E91EEC3C787A4A203B7631D786FA03E3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import itemMasterPartNumberComponent from './itemMasterPartNumber.component';
import itemMasterPartNumberService from './itemMasterPartNumber.svc';
import productGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm';
import productSubGroupFindForm from '../../../common/productSubGroupFindForm/productSubGroupFindForm';
import partGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let itemMasterPartNumber = angular.module('itemMasterPartNumber', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
    'partnumberfindform','customerfindform','productgroupfindform','productsubgroupfindform','routecodefindform',
    'partgroupfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterpartnumber', {
                url: '/itemmasterpartnumber',
                template: '<itemmasterpartnumber></itemmasterpartnumber>',
                params: {
                    accessType : null,  
                },
            });
    })
.directive('itemmasterpartnumber', itemMasterPartNumberComponent)
.factory('itemMasterPartNumberService', itemMasterPartNumberService.factory);

export default itemMasterPartNumber;