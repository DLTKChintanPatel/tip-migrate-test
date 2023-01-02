// LINT_TAG 5EBA74DAA0529C36B8B1419933D7045B31E81848A2363D5878C8CA0F1B5BB003
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
                "template": '<tcsessionvariables></tcsessionvariables>',
                params: {
                    accessType: null,
                },
            } );
    } )
    .directive( 'tcsessionvariables', tcSessionVariablesComponent );

export default tcSessionVariables;