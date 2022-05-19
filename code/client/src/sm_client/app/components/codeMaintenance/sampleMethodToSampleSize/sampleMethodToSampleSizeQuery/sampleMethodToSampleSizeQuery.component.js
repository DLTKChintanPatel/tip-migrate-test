// LINT_TAG 964853DC8A033C12E6FA661030251C1281032BF07E377EEF36C689147D973E97
'use strict';
import template from './sampleMethodToSampleSizeQuery.html-modified.js';
import controller from './sampleMethodToSampleSizeQuery.controller';

let sampleMethodToSampleSizeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodToSampleSizeQueryComponent;
