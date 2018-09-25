// LINT_TAG 9EC11B3B8E767E976344ECA3B2E160637FBF7233B30EF6CB8C3320ED63E4FA74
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