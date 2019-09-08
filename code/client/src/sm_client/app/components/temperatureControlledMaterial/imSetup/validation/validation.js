// LINT_TAG A9FE75750FCB38A503F42F6B67DD2063326E6C31BEB84FDE08626B1675871737
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import validationComponent from './validation.component';
import otificationTemplateFindForm from '../../../common/notificationTemplateFindForm/notificationTemplateFindForm';

let Validation = angular.module('imsetupValidation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    otificationTemplateFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.imsetup.validation', {
                "url":      '/validation',
                "template": '<imsetupvalidation></imsetupvalidation>'
            });
    })
    .directive('imsetupvalidation', validationComponent);

export default Validation;