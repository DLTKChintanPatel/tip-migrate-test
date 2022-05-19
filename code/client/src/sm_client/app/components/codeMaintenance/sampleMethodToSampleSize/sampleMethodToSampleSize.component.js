// LINT_TAG 638B9BE11775BC8D30B45E90DD80E0AB78C8CCBA9F30172031F0005855F418A9
'use strict';
import template from './sampleMethodToSampleSize.html-modified.js';
import controller from './sampleMethodToSampleSizeState.controller';

let sampleMethodToSampleSizeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodToSampleSizeComponent;
