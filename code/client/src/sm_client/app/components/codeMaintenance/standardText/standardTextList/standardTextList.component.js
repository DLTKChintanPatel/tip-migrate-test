// LINT_TAG 63007B44FC1A0AA08537614F2D2655D66821F0776C662B2D343B14691ACEA29D
'use strict';
import template from './standardTextList.html!text';
import controller from './standardTextList.controller';

let standardTextListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextListComponent;
