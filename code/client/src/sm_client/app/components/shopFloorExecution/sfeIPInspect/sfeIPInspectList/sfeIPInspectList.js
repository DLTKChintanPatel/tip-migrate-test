// LINT_TAG 279BEDBBD7DBA93768CFFC683EBB26A5DA8E6C29BA01629ABCA1E665D0AE32F0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipInspectListService from '../../../ipInspect/ipInspectList/ipInspectList.svc';
import itemMasterControlForm from '../../../common/itemMasterControlForm/itemMasterControlForm';

import controller from '../../../ipInspect/ipInspectList/ipInspectList.controller';
import template from '../../../ipInspect/ipInspectList/ipInspectList.html-modified.js';

let ipInspectListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipInspectList = angular.module('sfeipinspectlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'itemmastercontrolform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectlist', {
                "url":      '/sfeipinspectlist',
                "template": '<sfeipinspectlist></sfeipinspectlist>'
            });
    })
    .directive('sfeipinspectlist', ipInspectListComponent)
    .factory('ipInspectListService', ipInspectListService.factory);

export default ipInspectList;
