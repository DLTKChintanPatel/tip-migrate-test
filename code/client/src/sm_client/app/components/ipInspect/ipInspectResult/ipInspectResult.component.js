'use strict';
import template from './ipInspectResult.html';
import controller from './ipInspectResult.controller';

let ipInspectResultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipInspectResultComponent;
