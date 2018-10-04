// LINT_TAG B6FCD6C808E15A8A90D5E498E3647CA6C9FA20F8AC79F423BD337ABCCB223582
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