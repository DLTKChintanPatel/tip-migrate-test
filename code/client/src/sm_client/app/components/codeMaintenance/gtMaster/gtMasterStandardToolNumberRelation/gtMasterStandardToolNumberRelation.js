// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterStandardToolNumberRelationComponent from './gtMasterStandardToolNumberRelation.component';
import gtMasterStandardToolNumberRelationService from './gtMasterStandardToolNumberRelation.svc';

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