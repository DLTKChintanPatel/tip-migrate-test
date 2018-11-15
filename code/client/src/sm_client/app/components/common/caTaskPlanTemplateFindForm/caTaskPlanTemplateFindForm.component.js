// LINT_TAG 9241C9EF84A49CE353D4F665EA250A8E74CEEBC162439067DA90C24FAC220ACA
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
