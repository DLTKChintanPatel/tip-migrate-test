// LINT_TAG 59AD661639E22BB281F6FDF936A0BA124FF5D78F6A46B2DCF4AEAE10644D9D7A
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
