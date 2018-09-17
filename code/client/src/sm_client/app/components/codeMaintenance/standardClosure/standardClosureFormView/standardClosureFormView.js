// LINT_TAG A8C85EE2A76AA2CAECF3BE64071FF5998148443A4185F3AF5D42A53A52009E7C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import standardClosureFormViewComponent from './standardClosureFormView.component';
import standardClosureFormViewService from './standardClosureFormView.svc';

let standardClosureFormView = angular.module('standardclosureFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardclosure.standardclosureformview', {
                url: '/standardclosureformview',
                template: '<standardclosureformview></standardclosureformview>'
            });
    })
.directive('standardclosureformview', standardClosureFormViewComponent)
.directive('contenteditable',[ function() {
  return {
    require: 'ngModel',
    restrict: 'A',
    link: function(scope, elm, attr, ngModel) {

      function updateViewValue() {
        ngModel.$setViewValue(this.innerHTML);
      }

      //Or bind it to any other events
      elm.on('keyup', updateViewValue);

      scope.$on('$destroy', function() {
        elm.off('keyup', updateViewValue);
      });

      ngModel.$render = function() {
        elm.html(ngModel.$viewValue);
      }

    }
  }
}])
.factory('standardClosureFormViewService', standardClosureFormViewService.factory);

export default standardClosureFormView;