// LINT_TAG F35931B55F916A425ECAABA5A94E218159F844DBD4597063F946BFB482BA5251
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