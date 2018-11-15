// LINT_TAG F4162C4DFEF501FBFBBDAF7A51F6237E5DDF90CFE6928F7C991983C498E474E0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './partFamilyFindForm.html!text';
import controller from './partFamilyFindForm.controller';

let partFamilyFindFormComponent = function(){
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

export default partFamilyFindFormComponent;