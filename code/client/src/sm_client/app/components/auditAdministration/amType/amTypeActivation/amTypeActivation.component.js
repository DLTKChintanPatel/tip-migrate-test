// LINT_TAG 26069DED4A8AE1E7537F3912F63198D48947CCA10386BAD9114748036932A7A6
'use strict';
import '/styles/devExTheme.css!';
import template from './amTypeActivation.html!text';
import controller from './amTypeActivation.controller';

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
