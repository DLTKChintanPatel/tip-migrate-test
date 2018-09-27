// LINT_TAG 85AC1EF54837E57C97502D1B2B996F94112338208967A861ECD2EC8DD0D6C546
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