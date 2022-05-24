// LINT_TAG A6C1608168E491591C059C3403BB77EF2846363098CF6CA661FFD81DC463B7BF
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
import specificCriteriaReviewService from '../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.svc';
// merged in from .component.js
import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.controller';
import template from '../../../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.html-modified.js';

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



