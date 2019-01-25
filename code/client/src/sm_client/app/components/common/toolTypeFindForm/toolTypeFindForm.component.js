// LINT_TAG BD67596E8AA62F604E5F97760AF49E635F3883364196D4A6334E11BC186FADB2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './toolTypeFindForm.html!text';
import controller from './toolTypeFindForm.controller';

let toolTypeFindFormComponent = function(){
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

export default toolTypeFindFormComponent;