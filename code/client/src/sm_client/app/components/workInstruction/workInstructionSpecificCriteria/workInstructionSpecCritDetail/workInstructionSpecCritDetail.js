// LINT_TAG 29B44572E87DB07563953130DE02A4ECA1A74A4CA10F51F897AA059BAF073035
// 'use strict';
// import angular from 'angular';
// import 'angular-ui-router';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'DevExpress/dist/js/dx.all';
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
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCriteriaDetailService from '../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.svc';
// merged in from .component.js
import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.controller';
import template from '../../../codeMaintenance/specificCriteria/specificCriteriaDetail/specificCriteriaDetail.html!text';

let specificCriteriaDetailComponent = function() {
    return {
        template,
        controller,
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
    .factory('specificCriteriaDetailService', specificCriteriaDetailService.factory);

export default specificCriteriaDetail;