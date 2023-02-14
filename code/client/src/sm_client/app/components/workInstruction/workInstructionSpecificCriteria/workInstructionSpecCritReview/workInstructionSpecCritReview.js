// LINT_TAG 250A1705DAB469B40ECD1D2E9E3FDCE8C001A71F1752EF67D600A576744E68F9
// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'devextreme/dist/js/dx.all';
// import Grid from '../../../grid/grid';
// import specificCriteriaReviewComponent from './specificCriteriaReview.component';
// import specificCriteriaReviewService from './specificCriteriaReview.svc';

// let specificCriteriaReview = angular.module('specificCriteriaReview', [
// 	'ui.router','dx','ngSanitize','app.common', 'grid'
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.specificcriteria.specificcriteriareview', {
//                 url: '/specificcriteriareview',
//                 template: '<specificcriteriareview></specificcriteriareview>'
//             });
//     })
// .directive('specificcriteriareview', specificCriteriaReviewComponent)
// .factory('specificCriteriaReviewService', specificCriteriaReviewService.factory);

// export default specificCriteriaReview;

'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
// merged in from .component.js
// import template from '../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.html-modified.js';
import { SpecificCriteriaReview } from './../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component';
import { SpecificCriteriaReviewService } from './../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.service';

let specificCriteriaReviewComponent = function() {
    return {
        "template":         '<div></div>',	// Need to add template from SpecificCriteriaReview when migrating to angular
        SpecificCriteriaReview,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let specificCriteriaReview = angular.module('workInstructionSpecCritReview', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritreview', {
                "url":      '/workinstructionspeccritreview',
                "template": '<workinstructionspeccritreview></workinstructionspeccritreview>'
            });
    })
    .directive('workinstructionspeccritreview', specificCriteriaReviewComponent)
    .factory('specificCriteriaReviewService', SpecificCriteriaReviewService.factory);

export default specificCriteriaReview;

