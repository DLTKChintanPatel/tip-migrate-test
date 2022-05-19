'use strict';
import template from './amProcessToCommonCrit.html-modified.js';
import controller from './amProcessToCommonCrit.controller';

let amProcessToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amProcessToCommonCritComponent;