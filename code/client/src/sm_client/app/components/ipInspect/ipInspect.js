'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import ipInspectComponent from './ipInspect.component';

import ipInspectList from './ipInspectList/ipInspectList';
import ipInspectIdent from './ipInspectIdent/ipInspectIdent';
import ipInspectInspect from './ipInspectInspect/ipInspectInspect';
import ipInspectResult from './ipInspectResult/ipInspectResult';
import ipCreateForm from '../common/ipCreateForm/ipCreateForm';

import ipInspectDomain from './ipInspect.domain';
import ipInspectService from './ipInspect.svc';

let ipInspectModule = angular.module('app.ipinspect',[
    'ui.router',
    'ui.bootstrap',
    ipCreateForm.name,
    ipInspectResult.name,
    ipInspectInspect.name,
    ipInspectIdent.name,
    ipInspectList.name
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');
    $stateProvider
        .state('app.ipinspect', {
            abstract: true,
            url: '/ipinspect',
            template: '<ipinspect></ipinspect>'
        });
})
.directive('ipinspect', ipInspectComponent)
.factory('ipinspectdomain', ipInspectDomain.factory)
.factory('ipinspectservice', ipInspectService.factory);

export default ipInspectModule;
