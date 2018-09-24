// LINT_TAG E9E92B3692C0404881064D83BF085B89C5431226CEACCA1A0DC2472B1BBE8D3D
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