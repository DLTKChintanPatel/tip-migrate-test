// LINT_TAG 687B8A30950871CD228A0E97D78ABF7BFA15E9566EE611C9FF0F0B99F4719E25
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
