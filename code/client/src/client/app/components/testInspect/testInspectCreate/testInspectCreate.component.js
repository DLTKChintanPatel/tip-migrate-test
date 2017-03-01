'use strict';
import template from './testInspectCreate.html!text';
import controller from './testInspectCreate.controller';
import './testInspectCreate.css!';

let testInspectCreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: false,
		bindToController: false
	};
};

export default testInspectCreateComponent;
