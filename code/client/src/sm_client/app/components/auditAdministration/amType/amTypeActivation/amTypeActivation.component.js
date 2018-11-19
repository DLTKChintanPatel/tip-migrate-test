// LINT_TAG 500F81331FEEE131DE9BF661C5DAE8E634E8CFE784EA0016865B34D9D1348E8E
'use strict';
import '/styles/devExTheme.css!';
import template from './amTypeActivation.html!text';
import controller from './amTypeActivation.controller';
import './amTypeActivation.css!';

let amTypeActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeActivationComponent;
