'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import amIdentificationService from '../../../../auditProcess/auditIdentification/auditIdentification.svc';
import controller from '../../../../auditProcess/auditIdentification/auditIdentification.controller';
import template from '../../../../auditProcess/auditIdentification/auditIdentification.html!text';

let amTypeUiConfigIdentificationComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let amtypeuiconfigidentification = angular.module( 'amtypeuiconfigidentification', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amtype.amtypeuiconfig.identification', {
                //"abstract": true,
                "url":      '/identification',
                "template": '<amtypeuiconfigidentification></amtypeuiconfigidentification>'
            } );
    } )
    .directive( 'amtypeuiconfigidentification', amTypeUiConfigIdentificationComponent )
    .factory( 'amIdentificationService', amIdentificationService.factory );
export default amtypeuiconfigidentification;