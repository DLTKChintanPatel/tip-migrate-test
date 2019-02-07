// LINT_TAG 7D514EC813DEE5C12B2BAFBB7D6FD06C96FBEED8F008ACF966F01F38F05801DF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationComponent from './dmEscalation.component.js';
import dmEscalationDomain from './dmEscalation.domain';
import dmEscalationService from './dmEscalation.svc';
import 'angular-ui-sortable';
import dmEscalationQuery from './dmEscalationQuery/dmEscalationQuery';
import dmEscalationList from './dmEscalationList/dmEscalationList';
import dmEscalationResult from './dmEscalationResult/dmEscalationResult';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let dmEscalation = angular.module('app.dmescalation', [
        'ui.router',
        'ui.bootstrap',
        dmEscalationList.name,
        dmEscalationQuery.name,
        dmEscalationResult.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmescalation', {
                "abstract": true,
                "url": '/dmescalation',
                "template": '<dmescalation></dmescalation>'
            });
    })
    .directive('dmescalation', dmEscalationComponent)
    .factory('dmescalationdomain', dmEscalationDomain.factory)
    .factory('dmescalationservice', dmEscalationService.factory);
export default dmEscalation;
