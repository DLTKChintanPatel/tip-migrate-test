// LINT_TAG BF3BE07A44DB018C6B5F57EC184EDF7D52004038474515E4BD468B714C5AC8D8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './standardDispositionFindForm.html!text';
import controller from './standardDispositionFindForm.controller';

let standardDispositionFindFormComponent = function(){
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

export default standardDispositionFindFormComponent;