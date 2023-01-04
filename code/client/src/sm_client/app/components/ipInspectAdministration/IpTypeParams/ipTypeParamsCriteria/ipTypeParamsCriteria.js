// LINT_TAG ABA2C48B45B35CDDBE603995E634639639CBE55557B872AE899A122EDEACB4A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipTypeParamsCriteriaComponent from './ipTypeParamsCriteria.component';
import ipTypeParamsCriteriaService from './ipTypeParamsCriteria.svc';

let ipTypeParamsCriteria = angular.module('ipTypeParamsCriteria', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamscriteria', {
                url: '/iptypeparamscriteria',
                template: '<iptypeparamscriteria></iptypeparamscriteria>',
            });
    })
.directive('iptypeparamscriteria', ipTypeParamsCriteriaComponent)
.factory('ipTypeParamsCriteriaService', ipTypeParamsCriteriaService.factory);

export default ipTypeParamsCriteria;