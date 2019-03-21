// LINT_TAG 7731D550F242261552A9B71169E9B97254B27D3D3E93F1E098DEEABD969A18E8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterStandardToolNumberRelationComponent from './gtMasterStandardToolNumberRelation.component';
import gtMasterStandardToolNumberRelationService from './gtMasterStandardToolNumberRelation.svc';
import  assetNumberFindFormModule  from '../../../common/assetNumberFindForm/assetNumberFindForm';

let gtMasterStandardToolNumberRelation = angular.module('gtMasterStandardToolNumberRelation', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterstandardtoolnumberrelation', {
                url: '/gtmasterstandardtoolnumberrelation',
                template: '<gtmasterstandardtoolnumberrelation></gtmasterstandardtoolnumberrelation>'
            });
    })
.directive('gtmasterstandardtoolnumberrelation', gtMasterStandardToolNumberRelationComponent)
.factory('gtMasterStandardToolNumberRelationService', gtMasterStandardToolNumberRelationService.factory);

export default gtMasterStandardToolNumberRelation;