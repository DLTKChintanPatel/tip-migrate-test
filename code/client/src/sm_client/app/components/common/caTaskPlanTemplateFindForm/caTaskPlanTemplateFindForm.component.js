// LINT_TAG 9E1B1D20FDE030DA87C8B10AD8CC3C4FF353059BEFBC23E041FFE5849147C4A5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caTaskPlanTemplateFindForm.html!text';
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
