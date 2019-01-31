// LINT_TAG 85E84E1C311B608F6BE7FFF5AA909D93443AB017069AD737652046072E198010
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmBusinessUnitComponent from './tmBusinessUnit.component';
import tmBusinessUnitService from './tmBusinessUnit.svc';
// import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let tmBusinessUnit = angular.module('tmBusinessUnit', [
    'ui.router','dx','ngSanitize','app.common', 'grid', 
    // loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster.tmclass', {
                url: '/tmclass',
                template: '<tmclass></tmclass>'
            });
    })
.directive('tmclass', tmBusinessUnitComponent)
.factory('tmBusinessUnitService', tmBusinessUnitService.factory);

export default tmBusinessUnit;
