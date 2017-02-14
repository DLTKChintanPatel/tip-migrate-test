'use strict';
import template from './waiting.html!text';
import controller from './waiting.controller';
import './waiting.css!';

let WaitingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default WaitingComponent;
