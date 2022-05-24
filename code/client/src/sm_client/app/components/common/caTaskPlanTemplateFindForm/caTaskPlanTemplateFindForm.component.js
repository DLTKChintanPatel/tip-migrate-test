// LINT_TAG 7C1B1D53EB17DB069FBB2D5A9F6F1DAECFDDF75D3B88B29A90481E47736ABE1E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caTaskPlanTemplateFindForm.html-modified.js';
import controller from './caTaskPlanTemplateFindForm.controller';

let caTaskPlanTemplateFindFormComponent = function(){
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

export default caTaskPlanTemplateFindFormComponent;
