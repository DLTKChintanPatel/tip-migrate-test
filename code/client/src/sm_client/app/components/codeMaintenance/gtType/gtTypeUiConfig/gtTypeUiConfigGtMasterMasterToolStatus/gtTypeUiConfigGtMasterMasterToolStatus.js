'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtToolStatusService from '../../../gtMaster/gtMasterToolStatus/gtMasterToolStatus.svc';
import controller from '../../../gtMaster/gtMasterToolStatus/gtMasterToolStatus.controller';
import template from '../../../gtMaster/gtMasterToolStatus/gtMasterToolStatus.html-modified.js';

let gtTypeUiConfigGtMasterToolStatusComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let gttypeuiconfigtoolstatus = angular.module( 'gttypeuiconfigtoolstatus', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypeuiconfig.toolstatus', {
                //"abstract": true,
                "url":      '/toolstatus',
                "template": '<gttypeuiconfigtoolstatus></gttypeuiconfigtoolstatus>'
            } );
    } )
    .directive( 'gttypeuiconfigtoolstatus', gtTypeUiConfigGtMasterToolStatusComponent )
    .factory( 'gtToolStatusService', gtToolStatusService.factory );
export default gttypeuiconfigtoolstatus;