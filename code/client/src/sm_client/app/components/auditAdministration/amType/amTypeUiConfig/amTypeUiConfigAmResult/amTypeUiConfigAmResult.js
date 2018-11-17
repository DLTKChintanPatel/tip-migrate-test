// LINT_TAG 417387FFE7BE6D048C8CC9854861C4C7B26C5378FBC4CF3C79DE1A6DE0F49FDD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import amResultService from '../../../../auditProcess/auditResult/auditResult.svc';
import controller from '../../../../auditProcess/auditResult/auditResult.controller';
import template from '../../../../auditProcess/auditResult/auditResult.html!text';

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