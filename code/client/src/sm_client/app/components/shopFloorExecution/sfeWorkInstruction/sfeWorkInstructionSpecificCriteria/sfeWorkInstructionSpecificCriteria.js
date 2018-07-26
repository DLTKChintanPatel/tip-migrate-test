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
import operationFindForm from '../../../common/operationFindForm/operationFindForm';
import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
// import specificCriteriaService from './specificCriteria.svc';
// import specificCriteriaQuery from './sfeWorkInstructionSpecCritQuery/sfeWorkInstructionSpecCritQuery';
import specificCriteriaDetail from './sfeWorkInstructionSpecCritDetail/sfeWorkInstructionSpecCritDetail';
import specificCriteriaList from './sfeWorkInstructionSpecCritList/sfeWorkInstructionSpecCritList';
import specificCriteriaReview from './sfeWorkInstructionSpecCritReview/sfeWorkInstructionSpecCritReview';
import specificCriteriaDomain from '../../../codeMaintenance/specificCriteria/specificCriteria.domain';
import specificCriteriaService from '../../../codeMaintenance/specificCriteria/specificCriteria.svc';
import 'angular-ui-sortable';
import template from './sfeWorkInstructionSpecificCriteria.html!text';
import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaState.controller';

let sfeWorkInstructionSpecificCriteriaComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let sfeWorkInstructionSpecificCriteria = angular.module('sfeWorkInstructionSpecificCriteria', [
    'ui.router',
    'ui.bootstrap',
    specificCriteriaReview.name,
    specificCriteriaList.name,
    specificCriteriaDetail.name,
    // specificCriteriaQuery.name,
    'operationfindform','processcodefindform',
    'partnumberfindform','customerfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria', {
                abstract: true,
                url: '/sfeworkinstructionspecificcriteria',
                template: '<sfeworkinstructionspecificcriteria></sfeworkinstructionspecificcriteria>'
            });
    })
.directive('sfeworkinstructionspecificcriteria', sfeWorkInstructionSpecificCriteriaComponent)
.factory('specificcriteriadomain', specificCriteriaDomain.factory)
.factory('specificcriteriaservice', specificCriteriaService.factory);

export default sfeWorkInstructionSpecificCriteria;