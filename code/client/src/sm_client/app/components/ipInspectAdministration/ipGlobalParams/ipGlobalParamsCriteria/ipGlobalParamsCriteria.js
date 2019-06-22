// LINT_TAG 9F8409581843170DECD1A42D9590173DA145BEB04056E1C87AA731F2D9957171
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import ipGlobalParamsCriteriaComponent from './ipGlobalParamsCriteria.component';
import ipGlobalParamsCriteriaService from './ipGlobalParamsCriteria.svc';
import reassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';

let ipGlobalParamsCriteria = angular.module('ipGlobalParamsCriteria', [
	'ui.router','ngSanitize','app.common','reassigneefindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamscriteria', {
                url: '/ipglobalparamscriteria',
                template: '<ipglobalparamscriteria></ipglobalparamscriteria>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ipglobalparamscriteria', ipGlobalParamsCriteriaComponent)
.factory('ipGlobalParamsCriteriaService', ipGlobalParamsCriteriaService.factory);

export default ipGlobalParamsCriteria;