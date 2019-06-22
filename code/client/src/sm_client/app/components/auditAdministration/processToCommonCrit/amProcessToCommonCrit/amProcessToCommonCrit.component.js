'use strict';
import template from './amProcessToCommonCrit.html!text';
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