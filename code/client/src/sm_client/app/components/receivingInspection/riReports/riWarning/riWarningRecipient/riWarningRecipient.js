// LINT_TAG ACA495AA5BDBC8AD8B3ED89D70387DC89E76A4040DE74307EA266F1EC2B215EB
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