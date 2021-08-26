// LINT_TAG ED4045F52B1B734FD0621BECCD6EA8A043D286BD4D1EE7493FF431D30E4C0F15
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import cmTypeActivationComponent from './cmTypeActivation.component';
import cmTypeActivationService from './cmTypeActivation.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
import reassigneeFindForm from '../../../../../common/reassigneeFindForm/reassigneeFindForm';

let cmTypeActivation = angular.module('cmTypeActivation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindForm.name, reassigneeFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.cmtype.cmtypeactivation', {
            "url":      '/cmtypeactivation',
            "template": '<cmtypeactivation></cmtypeactivation>'
        });
    })
    .directive('cmtypeactivation', cmTypeActivationComponent)
    .factory('cmTypeActivationService', cmTypeActivationService.factory);

export default cmTypeActivation;