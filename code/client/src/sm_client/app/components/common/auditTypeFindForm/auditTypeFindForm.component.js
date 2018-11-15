// LINT_TAG 2FBEBA91C78AAA2D862814E729F2B547D87B11D79E62BD12A27392468A905AD5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './auditTypeFindForm.html!text';
import controller from './auditTypeFindForm.controller';

let auditTypeFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',
           
		},
		bindToController: true
	};
};

export default auditTypeFindFormComponent;