// LINT_TAG D3714BB3A79E21DE941EEAD00C763652D62C3A0BC644D4B2512B26F7C7B7465A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './copyMultiNcForm.html!text';
import controller from './copyMultiNcForm.controller';

let copyMultiNcFormComponent = function(){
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

export default copyMultiNcFormComponent;