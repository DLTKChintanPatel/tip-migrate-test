// LINT_TAG 9BAC6DE7DFAEB58CB0206C188EB041452DB0AEBAA0E78B6E73194B470EFAEB13
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caCodeFindForm.html!text';
import controller from './caCodeFindForm.controller';

let caCodeFindFormComponent = function(){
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

export default caCodeFindFormComponent;
