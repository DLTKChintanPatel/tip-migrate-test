// LINT_TAG 3FE3FE710B85E6B3A465416898598550FF4FE445FA56F3BF979911DD423E44E4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import tcSessionVariablesComponent from './tcSessionVariables.component';
import operationFindForm  from '../../common/operationFindForm/operationFindForm';


let tcSessionVariables = angular.module( 'tcSessionVariables', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    'operationfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.tcsessionvariables', {
                "url":  '/tcsessionvariables',
                "template": '<tcsessionvariables></tcsessionvariables>'
            } );
    } )
    .directive( 'tcsessionvariables', tcSessionVariablesComponent );

export default tcSessionVariables;