// LINT_TAG 9379F3F90DF112681A7979353347D354EF373D60BDF0DE4635EA5D86DEA37B71
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../grid/grid';
import itemMasterListComponent from './itemMasterList.component';
import itemMasterListService from './itemMasterList.svc';
import routeCodeFindForm from '../../../common/routeCodeFindForm/routeCodeFindForm';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import countryCodeFindForm from '../../../common/countryCodeFindForm/countryCodeFindForm';
import partGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';
import partFamilyFindForm  from '../../../common/partFamilyFindForm/partFamilyFindForm';

let itemMasterList = angular.module('itemMasterList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'partnumberfindform',
    'partgroupfindform', 'routecodefindform', 'countrycodefindform', partFamilyFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterlist', {
                "url":      '/itemmasterlist',
                "template": '<itemmasterlist></itemmasterlist>',
            });
    })
    .directive('itemmasterlist', itemMasterListComponent)
    .factory('itemMasterListService', itemMasterListService.factory);

export default itemMasterList;