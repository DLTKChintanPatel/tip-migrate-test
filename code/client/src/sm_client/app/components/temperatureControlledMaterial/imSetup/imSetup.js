// LINT_TAG 94C7BFFB4B8A75E07BAAA9261F09A809274F1744E228C610FD15EBCC8D02F4C2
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
import stockRoomFindForm from '../../common/stockRoomFindForm/stockRoomFindForm';
import toolTypeFindForm  from '../../common/toolTypeFindForm/toolTypeFindForm';

import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';
let imSetup = angular.module('imSetup', [
    'ui.router',
    'ui.bootstrap',
    revisionHistory.name,
    comments.name,
    validation.name,
    messageDialogBox.name,
    activation.name,
    stockRoomFindForm.name,
    toolTypeFindForm.name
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
