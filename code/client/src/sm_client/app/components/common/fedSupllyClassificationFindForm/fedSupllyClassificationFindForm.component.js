// LINT_TAG 9728CBA3960D7D335A2FF5B47048C765DBAAAAB91D0F23B7667DE793B538762E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './fedSupllyClassificationFindForm.html!text';
import controller from './fedSupllyClassificationFindForm.controller';

let fedSupllyClassificationFindFormComponent = function(){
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

export default fedSupllyClassificationFindFormComponent;