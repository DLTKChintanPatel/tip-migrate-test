'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtPropertyRecordService from '../../../gtMaster/gtMasterPropertyRecord/gtMasterPropertyRecord.svc';
import controller from '../../../gtMaster/gtMasterPropertyRecord/gtMasterPropertyRecord.controller';
import template from '../../../gtMaster/gtMasterPropertyRecord/gtMasterPropertyRecord.html-modified.js';

let gtTypeUiConfigGtMasterPropertyRecordComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let gttypeuiconfigpropertyrecord = angular.module( 'gttypeuiconfigpropertyrecord', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypeuiconfig.propertyrecord', {
                //"abstract": true,
                "url":      '/propertyrecord',
                "template": '<gttypeuiconfigpropertyrecord></gttypeuiconfigpropertyrecord>'
            } );
    } )
    .directive( 'gttypeuiconfigpropertyrecord', gtTypeUiConfigGtMasterPropertyRecordComponent )
    .factory( 'gtPropertyRecordService', gtPropertyRecordService.factory );
export default gttypeuiconfigpropertyrecord;