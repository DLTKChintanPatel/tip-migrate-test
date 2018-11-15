// LINT_TAG BAE73EDF66414A7F1BFB67CBCB3F7FC7A2F76014B57ECA93502C06D193206849
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caCategoryFindForm.html!text';
import controller from './caCategoryFindForm.controller';

let caCategoryFindFormComponent = function(){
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

export default caCategoryFindFormComponent;
