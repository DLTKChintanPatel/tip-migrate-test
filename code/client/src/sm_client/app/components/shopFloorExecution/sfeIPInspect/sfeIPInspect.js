'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import sfeIpInspectList from './sfeIpInspectList/sfeIpInspectList';
import sfeIpInspectIdent from './sfeIpInspectIdent/sfeIpInspectIdent';
import sfeIpInspectInspect from './sfeIpInspectInspect/sfeIpInspectInspect';
import sfeIpInspectResult from './sfeIpInspectResult/sfeIpInspectResult';
import ipCreateForm from '../../common/ipCreateForm/ipCreateForm';

import ipInspectDomain from '../../ipInspect/ipInspect.domain';

import template from './sfeIpInspect.html!text';
//import template from '../../ipInspect/ipInspect.html!text'
import controller from '../../ipInspect/ipInspectState.controller';

let sfeIpInspectComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let sfeIpInspect = angular.module('sfeipinspect',[
    'ui.router',
    'ui.bootstrap',
    ipCreateForm.name,
    sfeIpInspectResult.name,
    sfeIpInspectInspect.name,
    sfeIpInspectIdent.name,
    sfeIpInspectList.name
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');
    $stateProvider
        .state('app.shopfloorexecution.sfeipinspect', {
            abstract: true,
            url: '/sfeipinspect',
            template: '<sfeipinspect></sfeipinspect>'
        });
})
.directive('sfeipinspect', sfeIpInspectComponent)
.factory('ipinspectdomain', ipInspectDomain.factory);

export default sfeIpInspect;
