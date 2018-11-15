// LINT_TAG 7AB11FEE48E0E1D67DCF0582FEAB4907DC56826832250B5CEA654AE998F65EE1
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
