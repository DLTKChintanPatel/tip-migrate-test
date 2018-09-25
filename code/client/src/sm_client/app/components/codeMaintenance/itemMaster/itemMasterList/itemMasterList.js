// LINT_TAG ACF30A3EA1BB940EA66DC462D647514503367A731008D108DBAE9608ECD5E879
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import itemMasterListComponent from './itemMasterList.component';
import itemMasterListService from './itemMasterList.svc';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import countryCodeFindForm from '../../../common/countryCodeFindForm/countryCodeFindForm';
import partGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';

let itemMasterList = angular.module('itemMasterList', [
    'ui.router','dx','ngSanitize','app.common', 'grid', 'partnumberfindform',
    'partgroupfindform','routecodefindform','countrycodefindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterlist', {
                url: '/itemmasterlist',
                template: '<itemmasterlist></itemmasterlist>',
            });
    })
.directive('itemmasterlist', itemMasterListComponent)
.factory('itemMasterListService', itemMasterListService.factory);

export default itemMasterList;