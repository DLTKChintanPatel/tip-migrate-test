// LINT_TAG 85E84E1C311B608F6BE7FFF5AA909D93443AB017069AD737652046072E198010
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import personnelMasterComponent from './personnelMaster.component';
import personnelMasterService from './personnelMaster.svc';
// import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let personnelMaster = angular.module('personnelMaster', [
    'ui.router','dx','ngSanitize','app.common', 'grid', 
    // loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster.personnelmaster', {
                url: '/personnelmaster',
                template: '<personnelmaster></personnelmaster>'
            });
    })
.directive('personnelmaster', personnelMasterComponent)
.factory('personnelMasterService', personnelMasterService.factory);

export default personnelMaster;
