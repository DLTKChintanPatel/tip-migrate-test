// LINT_TAG 2AA7DF6FC26CFA0DC2FEFC9CA4A533DB0B280193A951A943361B5D7A793CB1BC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './workCenterFindForm.html-modified.js';
import controller from './workCenterFindForm.controller';

let workCenterFindFormComponent = function(){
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

export default workCenterFindFormComponent;
