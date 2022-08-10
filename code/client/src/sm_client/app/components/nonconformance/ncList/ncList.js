// LINT_TAG E49D7032F92FA3DB101812FB887975BB693A67CF299C1B3FA731263E8D1AD441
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
