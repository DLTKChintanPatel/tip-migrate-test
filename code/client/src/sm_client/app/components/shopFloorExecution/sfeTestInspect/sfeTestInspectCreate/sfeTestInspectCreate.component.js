'use strict';
import template from './sfeTestInspectCreate.html!text';
import controller from './sfeTestInspectCreate.controller';
import './sfeTestInspectCreate.css!';

let sfeTestInspectCreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: false,
		bindToController: false
	};
};

export default sfeTestInspectCreateComponent;
