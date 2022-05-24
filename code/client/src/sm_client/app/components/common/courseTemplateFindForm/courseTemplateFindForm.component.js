// LINT_TAG D787C9C97DDF0BF7716A8DB50AD99D7F992E4651DC4E4DA8A45675CCABC43C27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './courseTemplateFindForm.html-modified.js';
import controller from './courseTemplateFindForm.controller';

let courseTemplateFindFormComponent = function(){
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

export default courseTemplateFindFormComponent;
