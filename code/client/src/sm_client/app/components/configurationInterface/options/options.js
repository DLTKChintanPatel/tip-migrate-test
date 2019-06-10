// LINT_TAG CF3B73E566BE3D4256562652E955E5BD82B0DCC205C09B73F15C57E1BA2B6F93
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import optionsComponent from './options.component';
import optionsService from './options.svc';
import grid from '../../grid/grid';
let options = angular.module( 'options', [
    'ui.router',
    'ui.bootstrap',
    grid.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.configurationinterface.options', {
                //"abstract": true,
                "url":      '/options',
                "template": '<options></options>'
            } );
    } )
    .directive( 'options', optionsComponent )
    .factory( 'optionsService', optionsService.factory );
export default options;