// LINT_TAG FFEC469D8C295DBE2853E18473018E7AF85722147A445069ADDEA4E538E89E32
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRAppraiserComponent from './gageRRAppraiser.component.js';
import gageRRAppraiserService from './gageRRAppraiser.svc.js';
import 'angular-ui-sortable';

let gageRRAppraiser = angular.module( 'gageRRAppraiser', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gagerr.gagerranalysis.gagerrappraiser', {
                "abstract": false,
                "url":      '/gagerrappraiser',
                "template": '<gagerrappraiser></gagerrappraiser>'
            } );
    } )
    .directive( 'gagerrappraiser', gageRRAppraiserComponent )
    .factory( 'gagerrappraiserservice', gageRRAppraiserService.factory );
export default gageRRAppraiser;