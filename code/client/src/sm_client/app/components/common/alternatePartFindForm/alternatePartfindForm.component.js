// LINT_TAG DB6D9C5D18380DE3FD2CC9BA58D3C0C3938F044C598E567C01C6C1CAB5CFFF63
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './alternatePartfindForm.html!text';
import controller from './alternatePartfindForm.controller';

let alternatePartFindFormComponent = function(){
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

export default alternatePartFindFormComponent;
