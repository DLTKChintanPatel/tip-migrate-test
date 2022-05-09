// LINT_TAG CB64F9CCA519D158B8E334B508B253418784802C465511D31DEBAC230C6C86DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipTypeParamsValidationComponent from './ipTypeParamsValidation.component';
import ipTypeParamsValidationService from './ipTypeParamsValidation.svc';

let ipTypeParamsValidation = angular.module('ipTypeParamsValidation', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamsvalidation', {
                url: '/iptypeparamsvalidation',
                template: '<iptypeparamsvalidation></iptypeparamsvalidation>',
            });
    })
.directive('iptypeparamsvalidation', ipTypeParamsValidationComponent)
.factory('ipTypeParamsValidationService', ipTypeParamsValidationService.factory);

export default ipTypeParamsValidation;