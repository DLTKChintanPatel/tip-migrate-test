// LINT_TAG 8B00D312AF39507868AC27676405F6BFCF6F710E950C6D110297306ABAFECEED
'use strict';
import template from './ncIdentification.html!text';
import controller from './ncIdentification.controller';

let ncIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncIdentificationComponent;
