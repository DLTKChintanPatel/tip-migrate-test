// LINT_TAG F99C88BC6745EEE7D20906D5F13394491E1AFA28ED04C1105100C9F8E554AB18
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chToCaRelationComponent from './chToCaRelation.component';
import chToCaRelationService from './chToCaRelation.svc';

import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let chtocarelation = angular.module( 'chtocarelation', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports.chtocarelation', {
                //"abstract": true,
                "url":      '/chtocarelation',
                "template": '<chtocarelation></chtocarelation>'
            } );
    } )
    .directive( 'chtocarelation', chToCaRelationComponent )
    .factory( 'chToCaRelationService', chToCaRelationService.factory );

export default chtocarelation;