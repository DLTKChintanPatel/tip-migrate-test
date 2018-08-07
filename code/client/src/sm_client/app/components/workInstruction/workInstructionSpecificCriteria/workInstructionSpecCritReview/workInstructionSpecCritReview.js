// LINT_TAG 40191D6184B10B56B3F3CDA41E7170BC37A51BFD57E136DF5107CBD177C4CB09
// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'DevExpress';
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
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import specificCriteriaReviewService from '../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.svc';
// merged in from .component.js
import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.controller';
import template from '../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.html!text';

let specificCriteriaReviewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let specificCriteriaReview = angular.module('workInstructionSpecCritReview', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritreview', {
                url: '/workinstructionspeccritreview',
                template: '<workinstructionspeccritreview></workinstructionspeccritreview>'
            });
    })
.directive('workinstructionspeccritreview', specificCriteriaReviewComponent)
.factory('specificCriteriaReviewService', specificCriteriaReviewService.factory);

export default specificCriteriaReview;



