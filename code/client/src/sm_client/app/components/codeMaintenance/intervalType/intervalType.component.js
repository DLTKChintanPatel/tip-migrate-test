// LINT_TAG DF35EF419EA66E7F345E6B39701DD4F1C8F779EA351520DD1D110BFB5D65E81F
'use strict';
import template from './intervalType.html!text';
import controller from './intervalType.controller';

let intervalTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default intervalTypeComponent;
