// LINT_TAG 680C07F2545958DCF0AF6617FF45FC4430CE24E5E6B399FD2CE29E9DDD0F8ED6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './fracasIdentifierFindForm.html!text';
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