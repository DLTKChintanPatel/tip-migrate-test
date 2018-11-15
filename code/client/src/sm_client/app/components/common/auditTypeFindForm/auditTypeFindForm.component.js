// LINT_TAG 71520D756287F6A60A8EB7F8EA6FD0B2DABB5871AE499249F43337AC2021A8E7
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