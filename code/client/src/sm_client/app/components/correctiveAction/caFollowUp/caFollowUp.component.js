'use strict';
import template from './caFollowUp.html';
import controller from './caFollowUp.controller';

let caFollowUpComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caFollowUpComponent;
