// LINT_TAG E72E90DA333BC35B5FCA244241F1A45CC0F85376485C644352F387A6E9F10273
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './designAuthorityFindForm.html!text';
import controller from './designAuthorityFindForm.controller';

let designAuthorityFindFormComponent = function(){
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

export default designAuthorityFindFormComponent;