// LINT_TAG B58B7C37187AD19835B6C2F9EEB59B7E03E4617CE8026860CAC39439891554BB
'use strict';
import template from './chLetterType.html!text';
import controller from './chLetterTypeState.controller';

let chLetterTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeComponent;