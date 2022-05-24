// LINT_TAG ABA2C48B45B35CDDBE603995E634639639CBE55557B872AE899A122EDEACB4A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipTypeParamsCommentsComponent from './ipTypeParamsComments.component';
import ipTypeParamsCommentsService from './ipTypeParamsComments.svc';

let ipTypeParamsComments = angular.module('ipTypeParamsComments', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iptypeparams.iptypeparamscomments', {
                url: '/iptypeparamscomments',
                template: '<iptypeparamscomments></iptypeparamscomments>',
            });
    })
.directive('iptypeparamscomments', ipTypeParamsCommentsComponent)
.factory('ipTypeParamsCommentsService', ipTypeParamsCommentsService.factory);

export default ipTypeParamsComments;