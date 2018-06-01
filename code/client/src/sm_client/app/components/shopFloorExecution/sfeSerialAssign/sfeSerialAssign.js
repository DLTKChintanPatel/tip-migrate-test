'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import sfeSerialAssignComponent from './sfeSerialAssign.component';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import sfeSerialAssignService from './sfeSerialAssign.svc';

let sfeSerialAssign = angular.module( 'sfeSerialAssign', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeserialassign', {
                "url":      '/sfeserialassign',
                "template": '<sfeserialassign></sfeserialassign>'
            } );
    } )
    .directive( 'sfeserialassign', sfeSerialAssignComponent )
    .factory( 'sfeSerialAssignService', sfeSerialAssignService.factory );

export default sfeSerialAssign;