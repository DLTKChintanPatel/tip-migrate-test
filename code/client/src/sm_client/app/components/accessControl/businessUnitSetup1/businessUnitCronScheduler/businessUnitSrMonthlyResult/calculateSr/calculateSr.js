// LINT_TAG AC953FC7803495125F975D4A55FDF8D55BA8749D02B5FFC42A002D6A6F1F5E4F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import calculateSrComponent from './calculateSr.component';
let calculateSr = angular.module( 'businessunitsrmonthlyresultcalculateSr', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.calculateSr', {
                //"abstract": true,
                "url":      '/calculatesr',
                "template": '<srmonthlyresultcalculatesr></srmonthlyresultcalculatesr>'
            } );
    } )
    .directive( 'srmonthlyresultcalculatesr', calculateSrComponent );
export default calculateSr;
