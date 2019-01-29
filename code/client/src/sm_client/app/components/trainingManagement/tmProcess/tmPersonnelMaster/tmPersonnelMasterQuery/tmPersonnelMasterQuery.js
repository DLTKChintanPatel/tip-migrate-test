// LINT_TAG 24495387F870C9016C4ADCA87488BF1DF9AEFF31C99ADBB09CED4DC7E99A21C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmPersonnelMasterQueryComponent from './tmPersonnelMasterQuery.component';
import tmPersonnelMasterQueryService from './tmPersonnelMasterQuery.svc';
import skillLevelFindForm from '../../../../common/skillLevelFindForm/skillLevelFindForm';

let tmPersonnelMasterQuery = angular.module('tmPersonnelMasterQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterquery', {
                url: '/tmpersonnelmasterquery',
                template: '<tmpersonnelmasterquery></tmpersonnelmasterquery>'
            });
    })
.directive('tmpersonnelmasterquery', tmPersonnelMasterQueryComponent)
.factory('tmPersonnelMasterQueryService', tmPersonnelMasterQueryService.factory);

export default tmPersonnelMasterQuery;
