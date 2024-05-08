'use strict';
import template from './partReplacement.html!text';
import controller from './partReplacement.controller';

let partReplacementComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partReplacementComponent;
