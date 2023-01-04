// LINT_TAG AC11DF6A6DCDF7A6DF9BF8124545D2094E2329A19F0AA4CE6638DC08F779432A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './fracasIdentifierFindForm.html-modified.js';
import controller from './fracasIdentifierFindForm.controller';

let fracasIdentifierFindFormComponent = function(){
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

export default fracasIdentifierFindFormComponent;