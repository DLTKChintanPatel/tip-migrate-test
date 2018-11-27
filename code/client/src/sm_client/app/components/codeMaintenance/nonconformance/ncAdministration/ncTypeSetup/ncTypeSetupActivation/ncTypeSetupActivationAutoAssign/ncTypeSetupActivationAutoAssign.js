// LINT_TAG 22EC59A8E4BF6D21BC47A4C140C9EECE9924509FCD217B982C80D0C6FD7FF8A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupActivationAutoAssignComponent from './ncTypeSetupActivationAutoAssign.component';
import ncTypeSetupActivationAutoAssignService from './ncTypeSetupActivationAutoAssign.svc';
import loginidfindform from '../../../../../common/loginIdFindForm/loginIdFindForm';
import commodityfindform from '../../../../../common/commodityFindForm/commodityFindForm';
import partnumberfindform from '../../../../../common/partNumberFindForm/partNumberFindForm';
import reassigneefindform from '../../../../../common/reassigneeFindForm/reassigneeFindForm';

let nctypesetupactivationautoassign = angular.module( 'nctypesetupactivationautoassign', [
    'ui.router',
    'ui.bootstrap',
    'loginidfindform',
    'commodityfindform',
    'partnumberfindform',
    'reassigneefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupactivation.autoassign', {
                //"abstract": true,
                "url":      '/autoassign',
                "template": '<nctypesetupactivationautoassign></nctypesetupactivationautoassign>'
            } );
    } )
    .directive( 'nctypesetupactivationautoassign', ncTypeSetupActivationAutoAssignComponent )
    .factory( 'ncTypeSetupActivationAutoAssignService', ncTypeSetupActivationAutoAssignService.factory );
export default nctypesetupactivationautoassign;