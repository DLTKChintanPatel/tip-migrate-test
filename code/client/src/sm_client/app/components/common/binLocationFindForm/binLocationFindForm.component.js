// LINT_TAG 135BF6B4A5B6D7C3AC8A4AB1618CC688251F8C659C02854EA8F02ABCFCCE4284
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './binLocationFindForm.html!text';
import controller from './binLocationFindForm.controller';

let binLocationFindFormComponent = function(){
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

export default binLocationFindFormComponent;