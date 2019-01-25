// LINT_TAG C13818C1D19C2A170FAAD304F2325E4DBB999D64EA6CA1F6077DA6A43CF3C565
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './stockRoomFindForm.html!text';
import controller from './stockRoomFindForm.controller';

let stockRoomFindFormComponent = function(){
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

export default stockRoomFindFormComponent;