// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'DevExpress';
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
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import specificCriteriaDetailService from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.svc';
// merged in from .component.js
import controller from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.controller';
import template from '../../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.html!text';

let specificCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let specificCriteriaDetail = angular.module('sfeWorkInstructionSpecCritDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritdetail', {
                url: '/sfeworkinstructionspeccritdetail',
                template: '<sfeworkinstructionspeccritdetail></sfeworkinstructionspeccritdetail>'
            });
    })
.directive('sfeworkinstructionspeccritdetail', specificCriteriaDetailComponent)
.factory('specificCriteriaDetailService', specificCriteriaDetailService.factory);

export default specificCriteriaDetail;