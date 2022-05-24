// LINT_TAG EE4DA4AF1C734C50D230A66D8E991EA8EB9AFB2ACA9928D39457009FCBBA94DE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import amResultService from '../../../../auditProcess/auditResult/auditResult.svc';
import controller from '../../../../auditProcess/auditResult/auditResult.controller';
import template from '../../../../auditProcess/auditResult/auditResult.html-modified.js';

let amTypeUiConfigResultComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let amtypeuiconfigresult = angular.module( 'amtypeuiconfigresult', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amtype.amtypeuiconfig.result', {
                //"abstract": true,
                "url":      '/result',
                "template": '<amtypeuiconfigresult></amtypeuiconfigresult>'
            } );
    } )
    .directive( 'amtypeuiconfigresult', amTypeUiConfigResultComponent )
    .factory( 'amResultService', amResultService.factory );
export default amtypeuiconfigresult;