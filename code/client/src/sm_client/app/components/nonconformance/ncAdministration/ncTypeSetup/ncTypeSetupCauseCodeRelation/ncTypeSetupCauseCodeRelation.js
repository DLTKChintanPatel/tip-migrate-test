// LINT_TAG EE053055CBF8CF70324AF2DBCE395DA2421983CC509460A78015AD88700DE62D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupCauseCodeRelationComponent from './ncTypeSetupCauseCodeRelation.component';
import ncTypeSetupCauseCodeRelationService from './ncTypeSetupCauseCodeRelation.svc';
import causeCodeFindForm from '../../../../common/causeCodeFindForm/causeCodeFindForm';

let nctypesetupcausecoderelation = angular.module( 'nctypesetupcausecoderelation', [
    'ui.router',
    'ui.bootstrap',
    'causecodefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupcausecoderelation', {
                "url":      '/nctypesetupcausecoderelation',
                "template": '<nctypesetupcausecoderelation></nctypesetupcausecoderelation>'
            } );
    } )
    .directive( 'nctypesetupcausecoderelation', ncTypeSetupCauseCodeRelationComponent )
    .factory( 'ncTypeSetupCauseCodeRelationService', ncTypeSetupCauseCodeRelationService.factory );
export default nctypesetupcausecoderelation;