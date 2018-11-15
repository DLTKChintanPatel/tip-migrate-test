// LINT_TAG 3BD6E05474C5D713521FC43790D14DD9A7C3DDA8ECFC80DDE157DB8E3AAE91D3
'use strict';
import template from './caTypeRelStandardText.html!text';
import controller from './caTypeRelStandardText.controller';

let caTypeRelStandardTextComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelStandardTextComponent;