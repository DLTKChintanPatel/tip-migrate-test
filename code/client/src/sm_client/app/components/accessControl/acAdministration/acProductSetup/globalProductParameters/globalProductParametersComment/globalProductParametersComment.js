// LINT_TAG F956BE9BDB88FCD3E3457E00D8E1067BE8CAB1011AB465095C03A1CC0BDABA5F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as dx from 'devextreme/dist/js/dx.all';
import globalProductParametersCommentComponent from './globalProductParametersComment.component';
import globalProductParametersCommentService from './globalProductParametersComment.svc';

let globalProductParametersComment = angular.module( 'globalproductparameterscomment', [
    'ui.router', 'ui.bootstrap', 'dx'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.globalproductparameters.globalproductparameterscomment', {
                //"abstract": true,
                "url":      '/globalproductparameterscomment',
                "template": '<globalproductparameterscomment></globalproductparameterscomment>',
                params: {
                    accessType: null,
                },
            } );
    } )
    .directive( 'globalproductparameterscomment', globalProductParametersCommentComponent )
    .factory( 'globalProductParametersCommentService', globalProductParametersCommentService.factory );
export default globalProductParametersComment;