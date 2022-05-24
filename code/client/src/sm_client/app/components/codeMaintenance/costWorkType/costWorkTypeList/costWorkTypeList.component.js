// LINT_TAG 24A27493B6AE816E74E06BC6F777DC261AF444D2FEA71AE5B9355A35C79E76B2
'use strict';
import template from './costWorkTypeList.html-modified.js';
import controller from './costWorkTypeList.controller';

let costWorkTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeListComponent;
