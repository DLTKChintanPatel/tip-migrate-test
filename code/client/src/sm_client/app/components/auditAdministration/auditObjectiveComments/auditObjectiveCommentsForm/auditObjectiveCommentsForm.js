// LINT_TAG 21A09605509CE3C30B928AB7450BDD3D02B400566D010AF724C8C74FB34A15E1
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