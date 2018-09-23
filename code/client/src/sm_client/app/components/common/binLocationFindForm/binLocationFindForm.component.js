// LINT_TAG 261C21533152E28AA61071DBE0E78663900EDCF224E45EEFFA52937D5AA20083
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './binLocationFindForm.html!text';
import controller from './binLocationFindForm.controller';

let binLocationFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',
           
		},
		bindToController: true
	};
};

export default binLocationFindFormComponent;