// LINT_TAG 31393E0097AE84F37988939ADB60DC12D9DEC45F4564F9A6A05CD563D0F2348F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './countryCodeFindForm.html-modified.js';
import controller from './countryCodeFindForm.controller';

let countryCodeFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default countryCodeFindFormComponent;