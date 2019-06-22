'use strict';
import template from './smPartStatus.html!text';
import controller from './smPartStatus.controller';

let smPartStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smPartStatusComponent;
