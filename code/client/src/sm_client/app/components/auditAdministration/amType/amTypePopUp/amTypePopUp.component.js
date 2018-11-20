// LINT_TAG B0FF6776320067EA1D92E2D7960957CB5A30622E3303E9F3076374B0426D2D9A
'use strict';
import '/styles/devExTheme.css!';
import template from './amTypePopUp.html!text';
import controller from './amTypePopUp.controller';

let amTypePopUpComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypePopUpComponent;
