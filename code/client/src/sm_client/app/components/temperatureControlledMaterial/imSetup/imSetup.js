// LINT_TAG 7D196C9DD1FB5B3F33C0EF45EA562D5B9D69FA9BB6FECA58A77DE7DD62AA2373
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import imSetupComponent from './imSetup.component';
import 'angular-sanitize';
import imSetupService from './imSetup.svc';
import imSetupDomain from './imSetup.domain';
import revisionHistory from './revisionHistory/revisionHistory';
import validation from './validation/validation';
import comments from './comments/comments';
import activation from './activation/activation';

import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';
let imSetup = angular.module('imSetup', [
    'ui.router',
    'ui.bootstrap',
    revisionHistory.name,
    comments.name,
    validation.name,
    messageDialogBox.name,
    activation.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.imsetup', {
                "abstract": true,
                "url":      '/imsetup',
                "template": '<imsetup></imsetup>'
            });
    })
    .directive('imsetup', imSetupComponent)
    .factory('imSetupDomain', imSetupDomain.factory)
    .factory('imSetupService', imSetupService.factory);
export default imSetup;
