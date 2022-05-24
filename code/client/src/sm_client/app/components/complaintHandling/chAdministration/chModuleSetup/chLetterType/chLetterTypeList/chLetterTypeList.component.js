// LINT_TAG 75674CF70AC11088BB13D3C0B9910948897FECB72D9E1F473995D4C7AA0F8C87
'use strict';
import template from './chLetterTypeList.html-modified.js';
import controller from './chLetterTypeList.controller';

let chLetterTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeListComponent;
