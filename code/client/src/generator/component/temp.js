'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import <%= name %>Component from './<%= name %>.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let <%= name %>Module = angular.module('<%= name %>', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('<%= name %>', {
                url: '/<%= name %>',
                template: '<<%= name %>></<%=name %>>'
            });
    })
.directive('<%= name %>', <%= name %>Component);

export default <%= name %>Module;
