// LINT_TAG EBBF747AD55D775CA6C1F55B0772D0B3AA3028A048968B0BBC6DC7B5893D9F0F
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