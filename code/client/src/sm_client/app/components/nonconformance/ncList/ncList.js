// LINT_TAG 3BF0D0E3ED0B470395CFE85464904A1294C3D684984B77ACFCC6F74B44917060
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ncListService from './ncList.svc';
import ncListComponent from './ncList.component';
import massReassCommForNcCa from '../../common/massReassCommForNcCa/massReassCommForNcCa';
import copyMultiNcForm  from '../../common/copyMultiNcForm/copyMultiNcForm';

// let ncList = angular.module('ncList', [
//     'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'massreasscommforncca', copyMultiNcForm.name
// ])

// Temporary removed 'massreasscommforncca' to fix compilation issue with angular 13
let ncList = angular.module('ncList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', copyMultiNcForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nclist', {
                "url":      '/nclist',
                "template": '<nclist></nclist>',
                "params":   { "data": null }
            });
    })
    .directive('nclist', ncListComponent)
    .factory('ncListService', [ '$compile', ncListService.factory ]);

export default ncList;
