// LINT_TAG 288F019C013CD415F4B7E9ECB57AA221EF6CBBBE7F9FA0799525A3313CB623D9
// 'use strict';
// import angular from 'angular';
// import 'angular-ui';
// import 'angular-ui-router';
// import specificCriteriaComponent from './specificCriteria.component';
// import 'angular-sanitize';
// import * as jQuery from 'jquery';
// import * as Globalize from 'jquery/globalize';
// import * as dx from 'DevExpress';
// import specificCriteriaService from './specificCriteria.svc';
// import specificCriteriaQuery from './specificCriteriaQuery/specificCriteriaQuery';
// import specificCriteriaDetail from './specificCriteriaDetail/specificCriteriaDetail';
// import specificCriteriaList from './specificCriteriaList/specificCriteriaList';
// import specificCriteriaReview from './specificCriteriaReview/specificCriteriaReview';
// import specificCriteriaDomain from './specificCriteria.domain';
// import operationFindForm from '../../common/operationFindForm/operationFindForm';
// import processCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
// import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
// import CustomerFindForm from '../../common/customerFindForm/customerFindForm';

// import 'angular-ui-sortable';

// let specificCriteria = angular.module('app.specificcriteria', [
//     'ui.router',
//     'ui.bootstrap',
//     'operationfindform','processcodefindform',
//     'partnumberfindform','customerfindform',
//     specificCriteriaQuery.name,
//     specificCriteriaDetail.name,
//     specificCriteriaList.name,
//     specificCriteriaReview.name
// ])
//     .config(($stateProvider, $urlRouterProvider)=>{
//         $urlRouterProvider.otherwise('/');

//         $stateProvider
//             .state('app.specificcriteria', {
//                 abstract: true,
//                 url: '/specificcriteria',
//                 template: '<specificcriteria></specificcriteria>'
//             });
//     })
// .directive('specificcriteria', specificCriteriaComponent)
// .factory('specificcriteriadomain', specificCriteriaDomain.factory)
// .factory('specificcriteriaservice', specificCriteriaService.factory);
// export default specificCriteria;




'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
// import specificCriteriaService from './specificCriteria.svc';
// import specificCriteriaQuery from './workInstructionSpecCritQuery/workInstructionSpecCritQuery';
import specificCriteriaDetail from './workInstructionSpecCritDetail/workInstructionSpecCritDetail';
import specificCriteriaList from './workInstructionSpecCritList/workInstructionSpecCritList';
import specificCriteriaReview from './workInstructionSpecCritReview/workInstructionSpecCritReview';
import specificCriteriaUsage from './workInstructionSpecCritUsage/workInstructionSpecCritUsage';
import specificCriteriaDomain from '../../codeMaintenance/specificCriteria/specificCriteria.domain';
import specificCriteriaService from '../../codeMaintenance/specificCriteria/specificCriteria.svc';
import 'angular-ui-sortable';
import template from './workInstructionSpecificCriteria.html!text';
import controller from '../../codeMaintenance/specificCriteria/specificCriteriaState.controller';

let workInstructionSpecificCriteriaComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let workInstructionSpecificCriteria = angular.module('workInstructionSpecificCriteria', [
    'ui.router',
    'ui.bootstrap',
    specificCriteriaReview.name,
    specificCriteriaList.name,
    specificCriteriaDetail.name,
    specificCriteriaUsage.name,
    // specificCriteriaQuery.name,
    'operationfindform','processcodefindform',
    'partnumberfindform','customerfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria', {
                abstract: true,
                url: '/workinstructionspecificcriteria',
                template: '<workinstructionspecificcriteria></workinstructionspecificcriteria>'
            });
    })
.directive('workinstructionspecificcriteria', workInstructionSpecificCriteriaComponent)
.factory('specificcriteriadomain', specificCriteriaDomain.factory)
.factory('specificcriteriaservice', specificCriteriaService.factory);

export default workInstructionSpecificCriteria;