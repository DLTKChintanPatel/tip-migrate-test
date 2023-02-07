// LINT_TAG B5D2EB8EFB391E5438F14772554C3238D91CBE425D76CF6A42FCBE39EB63E551
// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'devextreme/dist/js/dx.all';
// import Grid from '../../../grid/grid';
// import specificCriteriaDetailComponent from './specificCriteriaDetail.component';
// import specificCriteriaDetailService from './specificCriteriaDetail.svc';

// let specificCriteriaDetail = angular.module('specificCriteriaDetail', [
// 	'ui.router','dx','ngSanitize','app.common', 'grid'
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.specificcriteria.specificcriteriadetail', {
//                 url: '/specificcriteriadetail',
//                 template: '<specificcriteriadetail></specificcriteriadetail>'
//             });
//     })
// .directive('specificcriteriadetail', specificCriteriaDetailComponent)
// .factory('specificCriteriaDetailService', specificCriteriaDetailService.factory);

// export default specificCriteriaDetail;

'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
// merged in from .component.js
// import template from '../../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.html';
import { SpecificCriteriaFormViewService } from './../../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.service';
import { SpecificCriteriaFormView } from './../../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component';

let specificCriteriaDetailComponent = function() {
    return {
        "template":         '<div></div>',    // Need to add template from SpecificCriteriaFormView when migrating to angular
        SpecificCriteriaFormView,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let specificCriteriaDetail = angular.module('workInstructionSpecCritDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritdetail', {
                "url":      '/workinstructionspeccritdetail',
                "template": '<workinstructionspeccritdetail></workinstructionspeccritdetail>'
            });
    })
    .directive('workinstructionspeccritdetail', specificCriteriaDetailComponent)
    .factory('specificCriteriaDetailService', SpecificCriteriaFormViewService.factory);

export default specificCriteriaDetail;