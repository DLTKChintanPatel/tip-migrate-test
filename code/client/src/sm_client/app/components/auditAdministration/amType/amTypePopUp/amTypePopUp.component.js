// LINT_TAG 1DF9D787B459B0D9EA67B58980C2297B1C651F72DAC30D9B173DB4D87D5CA947
'use strict';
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
