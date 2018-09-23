// LINT_TAG 9ED33F7B635A8F71FE67611924B8D5CF81A1DEA66C7291C6711D0CC7FD9BF944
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
import commodityFindForm from '../../../common/commodityFindForm/commodityFindForm';
import partCriticalityFindForm from '../../../common/partCriticalityFindForm/partCriticalityFindForm'
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm'

let itemMasterPartNumber = angular.module('itemMasterPartNumber', [
    'ui.router','dx','ngSanitize','app.common', 'grid','operationfindform','processcodefindform',
    'partnumberfindform','customerfindform','productgroupfindform','productsubgroupfindform','routecodefindform',
    'partgroupfindform','commodityfindform','partcriticalityfindform','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterpartnumber', {
                url: '/itemmasterpartnumber',
                template: '<itemmasterpartnumber></itemmasterpartnumber>',
            });
    })
.directive('itemmasterpartnumber', itemMasterPartNumberComponent)
.factory('itemMasterPartNumberService', itemMasterPartNumberService.factory);

export default itemMasterPartNumber;