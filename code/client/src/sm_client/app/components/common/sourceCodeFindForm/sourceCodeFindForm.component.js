// LINT_TAG 5AA9A35CC77AD12322D99994F42F95F2EF6181799641F597A34BAD6539B5A973
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './sourceCodeFindForm.html!text';
import controller from './sourceCodeFindForm.controller';

let sourceCodeFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default sourceCodeFindFormComponent;