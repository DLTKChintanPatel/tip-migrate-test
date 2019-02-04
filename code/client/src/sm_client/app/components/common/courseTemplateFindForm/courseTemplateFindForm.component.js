// LINT_TAG 8172BAE8E25B2EFA344B2917F446FE997599723D4965911EF10DB7EEC0B23F5B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './courseTemplateFindForm.html!text';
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
