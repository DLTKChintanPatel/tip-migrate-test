// LINT_TAG D9CFFFDDBB6F0DB5D91AB687648700375FF8456614A1171BB43F4639C3F878BE
'use strict';
import template from './sampleMethod.html-modified.js';
import controller from './sampleMethodState.controller';

let sampleMethodComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodComponent;