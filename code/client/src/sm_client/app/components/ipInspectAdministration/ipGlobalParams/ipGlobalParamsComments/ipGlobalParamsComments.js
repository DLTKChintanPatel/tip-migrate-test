// LINT_TAG 8DC85F9953B1A57DF822B7E1735664E33C65E00CFE8D854FD617A83FAC6BEECB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipGlobalParamsCommentsComponent from './ipGlobalParamsComments.component';
import ipGlobalParamsCommentsService from './ipGlobalParamsComments.svc';

let ipGlobalParamsComments = angular.module('ipGlobalParamsComments', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamscomments', {
                url: '/ipglobalparamscomments',
                template: '<ipglobalparamscomments></ipglobalparamscomments>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ipglobalparamscomments', ipGlobalParamsCommentsComponent)
.factory('ipGlobalParamsCommentsService', ipGlobalParamsCommentsService.factory);

export default ipGlobalParamsComments;