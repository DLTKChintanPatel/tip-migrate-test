// LINT_TAG A9FE75750FCB38A503F42F6B67DD2063326E6C31BEB84FDE08626B1675871737
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import activationComponent from './activation.component';

let Activation = angular.module('imsetupActivation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.imsetup.activation', {
                "url":      '/activation',
                "template": '<imsetupactivation></imsetupactivation>'
            });
    })
    .directive('imsetupactivation', activationComponent);

export default Activation;