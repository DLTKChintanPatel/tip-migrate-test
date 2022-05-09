// LINT_TAG 54D5DDC3F3F4C2D1A7A114616BBB8203B65D4619937BEDA3F80627C35AFAD103
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import changePriorityComponent from './changePriority.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import changePriorityService from './changePriority.svc';
import changePriorityQuery from './changePriorityQuery/changePriorityQuery';
import changePriorityList from './changePriorityList/changePriorityList';
import changePriorityFormView from './changePriorityFormView/changePriorityFormView';
import changePriorityDomain from './changePriority.domain';

import 'angular-ui-sortable';

let changePriority = angular.module('changepriority', [
    'ui.router',
    'ui.bootstrap',
    changePriorityQuery.name,
    changePriorityList.name,
    changePriorityFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.changepriority', {
                "abstract": true,
                "url":      '/changepriority',
                "params":   {
                    "accessType": null,
                },
                "template": '<changepriority></changepriority>'
            });
    })
    .directive('changepriority', changePriorityComponent)
    .factory('changePriorityDomain', changePriorityDomain.factory)
    .factory('changePriorityService', changePriorityService.factory);
export default changePriority;