'use strict';
import template from './caClosure.html';
import controller from './caClosure.controller';

let caClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caClosureComponent;
