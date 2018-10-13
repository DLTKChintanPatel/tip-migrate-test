'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
// import * as dx from 'DevExpress';
// import Grid from '../../grid/grid';
import ncVoidFormComponent from './ncVoidForm.component';
import ncVoidFormService from './ncVoidForm.svc';

let ncVoidForm = angular.module('ncVoidForm', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncvoid.ncvoidform', {
                url: '/ncvoidform',
                template: '<ncvoidform></ncvoidform>'
            });
    })
.directive('ncvoidform', ncVoidFormComponent)
.factory('ncVoidFormService', ncVoidFormService.factory);

export default ncVoidForm;