// LINT_TAG B61E7BEAEDCDB87FEE1697F2F944BD6F4089A4017EDCBE5A0E2B1904D72C0D2A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acWorkDayComponent from './acWorkDay.component.js';
import acWorkDayDomain from './acWorkDay.domain';
import acWorkDayService from './acWorkDay.svc';
import 'angular-ui-sortable';
import acWorkDayList from './acWorkDayList/acWorkDayList';
import acWorkDayForm from './acWorkDayForm/acWorkDayForm';

let acWorkDay = angular.module( 'acworkday', [
    'ui.router',
    'ui.bootstrap',  
    acWorkDayList.name , 
    acWorkDayForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acworkday', {
                "abstract": true,
                "url":      '/acworkday',
                "template": '<acworkday></acworkday>'
            } );
    } )
    .directive( 'acworkday', acWorkDayComponent )
    .factory( 'acworkdaydomain', acWorkDayDomain.factory )
    .factory( 'acworkdayservice', acWorkDayService.factory );
export default acWorkDay;