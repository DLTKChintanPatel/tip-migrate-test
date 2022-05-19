// LINT_TAG 78FCBEC1C051B161F3466C93392B775CAA2C04846BF50096BD6C422F10DA1214
'use strict';
import template from './amTypePopUp.html-modified.js';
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
