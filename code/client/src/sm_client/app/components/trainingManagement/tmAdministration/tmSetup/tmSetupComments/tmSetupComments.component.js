'use strict';
import template from './tmSetupComments.html';
import controller from './tmSetupComments.controller';

let tmSetupCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSetupCommentsComponent;
