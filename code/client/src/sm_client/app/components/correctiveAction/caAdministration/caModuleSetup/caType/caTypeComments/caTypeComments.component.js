// LINT_TAG 95DC84E9D4A99FA813C017ECDB2C792B7B8465C7290071F769597568CC4C245F
'use strict';
import template from './caTypeComments.html!text';
import controller from './caTypeComments.controller';

let caTypeCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeCommentsComponent;