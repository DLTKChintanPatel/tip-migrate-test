// LINT_TAG 643847023BA2CF0D7E00E58CD0AC3DC6392E512D8C10770B9CAD7E1DADB53DCC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditObjectiveCommentsFormComponent from './auditObjectiveCommentsForm.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import auditObjectiveCommentsFormService from './auditObjectiveCommentsForm.svc';

import 'angular-ui-sortable';

let auditObjectiveCommentsForm = angular.module( 'auditobjectivecommentsform', [
    'ui.router', 'ui.bootstrap', 'dx','ngSanitize', 'app.common', 'ui.sortable'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.auditobjectivecomments.auditobjectivecommentsform', {
                "url":      '/auditobjectivecommentsform',
                "template": '<auditobjectivecommentsform></auditobjectivecommentsform>'
            } );
    } )
    .directive( 'auditobjectivecommentsform', auditObjectiveCommentsFormComponent )
    .factory( 'auditobjectivecommentsformservice', auditObjectiveCommentsFormService.factory );
export default auditObjectiveCommentsForm;