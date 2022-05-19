// LINT_TAG B9EE179058DE9B2EAB128C44C4900EEDD92F215891AAA94378A413EBDFC00A74
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './sourceCodeFindForm.html-modified.js';
import controller from './sourceCodeFindForm.controller';

let sourceCodeFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default sourceCodeFindFormComponent;