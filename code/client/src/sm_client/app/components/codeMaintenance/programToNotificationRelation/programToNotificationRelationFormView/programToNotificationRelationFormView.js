// LINT_TAG 16D7DBB35F9EC47AF7BE1AA4DCA2645FCE824035D6D42D38E05D437F2E016F2E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNotificationRelationFormViewComponent from './programToNotificationRelationFormView.component';
import programToNotificationRelationFormViewService from './programToNotificationRelationFormView.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let programtonotificationrelationformview = angular.module( 'programtonotificationrelationformview', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation.programtonotificationrelationformview', {
                //"abstract": true,
                "url":      '/programtonotificationrelationformview',
                "template": '<programtonotificationrelationformview></programtonotificationrelationformview>'
            } );
    } )
    .directive( 'programtonotificationrelationformview', programToNotificationRelationFormViewComponent )
    .factory( 'programToNotificationRelationFormViewService', programToNotificationRelationFormViewService.factory );
export default programtonotificationrelationformview;