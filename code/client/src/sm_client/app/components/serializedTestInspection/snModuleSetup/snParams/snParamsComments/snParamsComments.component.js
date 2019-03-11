// LINT_TAG B6DFA4FE6DA6ED6CBE4593423AB0E51A65BAB316AEFC1A0C3893FCB2BDF670CA
'use strict';
import template from './snParamsComments.html!text';
import controller from './snParamsComments.controller';

let snParamsCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsCommentsComponent;
