// LINT_TAG 626EF654075D8E2E74EA43FF03819FDBB27CA7B042E58129BBCA59CA71EF5241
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