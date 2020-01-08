// LINT_TAG 1901FDF68BBEB5400C9861FEFD447BCAEAFBA29D9C6227392120B9878C03BDDD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtAssetsCurrentlyInUseComponent from './gtAssetsCurrentlyInUse.component';
import gtAssetsCurrentlyInUseService from './gtAssetsCurrentlyInUse.svc';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let gtAssetsCurrentlyInUse = angular.module( 'app.gtassetscurrentlyinuse', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtassetscurrentlyinuse', {
                //"abstract": true,
                "url":      '/gtassetscurrentlyinuse',
                "template": '<gtassetscurrentlyinuse></gtassetscurrentlyinuse>'
            } );
    } )
    .directive( 'gtassetscurrentlyinuse', gtAssetsCurrentlyInUseComponent )
    .factory( 'gtAssetsCurrentlyInUseService', gtAssetsCurrentlyInUseService.factory );
export default gtAssetsCurrentlyInUse;