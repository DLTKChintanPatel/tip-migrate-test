// LINT_TAG D3122FF03E0779F9B71401BBFA1DBCCB8F1FA9AFD5A5C4AEF76B23CD3F04A292
'use strict';
import template from './amTypeComments.html!text';
import controller from './amTypeComments.controller';

let amTypeCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeCommentsComponent;
