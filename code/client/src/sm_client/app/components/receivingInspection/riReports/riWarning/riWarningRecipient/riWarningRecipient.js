// LINT_TAG 8886CF0D450F2391AF0C4AA125AA2CD8ED532F234D17034D8F19A279AC64F523
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import riWarningRecipientComponent from './riWarningRecipient.component';
import RiWarningRecipientService from './riWarningRecipient.svc';
import messageDialogboxService from '../../../../../components/messageDialogBox/messageDialogBox';

let riWarningRecipient = angular.module('riwarningrecipient', [
    'ui.router',
    'ui.bootstrap',
    messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.riwarning.riwarningrecipient', {
                "abstract": false,
                "url":      '/riwarningrecipient',
                "template": '<riwarningrecipient></riwarningrecipient>'
            });
    })
    .directive('riwarningrecipient', riWarningRecipientComponent)
    .factory('riWarningRecipientService', RiWarningRecipientService.factory);

export default riWarningRecipient;