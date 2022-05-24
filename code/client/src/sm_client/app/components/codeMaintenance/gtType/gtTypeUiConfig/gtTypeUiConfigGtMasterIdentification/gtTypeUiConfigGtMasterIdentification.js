'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtIdentificationService from '../../../gtMaster/gtMasterIdentification/gtMasterIdentification.svc';
import controller from '../../../gtMaster/gtMasterIdentification/gtMasterIdentification.controller';
import template from '../../../gtMaster/gtMasterIdentification/gtMasterIdentification.html-modified.js';

let gtTypeUiConfigGtMasterIdentificationComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let gttypeuiconfigidentification = angular.module( 'gttypeuiconfigidentification', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypeuiconfig.identification', {
                //"abstract": true,
                "url":      '/identification',
                "template": '<gttypeuiconfigidentification></gttypeuiconfigidentification>'
            } );
    } )
    .directive( 'gttypeuiconfigidentification', gtTypeUiConfigGtMasterIdentificationComponent )
    .factory( 'gtIdentificationService', gtIdentificationService.factory );
export default gttypeuiconfigidentification;