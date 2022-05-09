// LINT_TAG 8ABDE87678DF4531EBD812B4BBEE15763CEEACB31F5A0982A67B9C0AE9C0B0C3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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