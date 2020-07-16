// LINT_TAG 2BE7B8A284D3192673AE94193BA53B99762306D63AF98B2331F07ACC217B69
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chToNcRelationComponent from './chToNcRelation.component';
import chToNcRelationService from './chToNcRelation.svc';

import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let chtoncrelation = angular.module( 'chtoncrelation', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports.chtoncrelation', {
                //"abstract": true,
                "url":      '/chtoncrelation',
                "template": '<chtoncrelation></chtoncrelation>'
            } );
    } )
    .directive( 'chtoncrelation', chToNcRelationComponent )
    .factory( 'chToNcRelationService', chToNcRelationService.factory );

export default chtoncrelation;