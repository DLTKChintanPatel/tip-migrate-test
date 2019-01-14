// LINT_TAG 6802C6F0F83A7B0DFCA62372ED5FB6996055719A57184B313115EAA6CEE4D422
'use strict';
import template from './caCategoryQuery.html!text';
import controller from './caCategoryQuery.controller';

let caCategoryQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryQueryComponent;
