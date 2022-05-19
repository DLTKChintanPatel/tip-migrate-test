// LINT_TAG 800A7553733B95AAC2706FF4571A4BE43B6ADD44EC2631CBE9F48C1AB2A81E35
// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'devextreme/dist/js/dx.all';
// import Grid from '../../../grid/grid';
// import specificCriteriaListComponent from './specificCriteriaList.component';
// import specificCriteriaListService from './specificCriteriaList.svc';

// let specificCriteriaList = angular.module('specificCriteriaList', [
// 	'ui.router','dx','ngSanitize','app.common', 'grid'
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.specificcriteria.specificcriterialist', {
//                 url: '/specificcriterialist',
//                 template: '<specificcriterialist></specificcriterialist>'
//             });
//     })
// .directive('specificcriterialist', specificCriteriaListComponent)
// .factory('specificCriteriaListService', specificCriteriaListService.factory);

// export default specificCriteriaList;


'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCriteriaListService from '../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.svc';
// merged in from .component.js
import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.controller';
import template from '../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.html-modified.js';

let specificCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let specificCriteriaList = angular.module('workInstructionSpecCritList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritlist', {
                url: '/workinstructionspeccritlist',
				template: '<workinstructionspeccritlist></workinstructionspeccritlist>',
				params: {
                    accessType : null, 
                },
            });
    })
.directive('workinstructionspeccritlist', specificCriteriaListComponent)
.factory('specificCriteriaListService', specificCriteriaListService.factory);

export default specificCriteriaList;