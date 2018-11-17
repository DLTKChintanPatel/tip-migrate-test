// LINT_TAG 721E5B13D503F12DA2AB5A89A53FADFD7F91FD4083E533D89C1425077EB8B537
'use strict';
import template from './amType.html!text';
import controller from './amTypeState.controller';

let amTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeComponent;