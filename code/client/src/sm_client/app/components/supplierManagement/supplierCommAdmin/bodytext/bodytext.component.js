'use strict';
import template from './bodytext.html!text';
import controller from './bodytext.controller';

let bodytextComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default bodytextComponent;