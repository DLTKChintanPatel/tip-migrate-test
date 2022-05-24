'use strict';
import template from './smQualitativeAnalysis.html-modified.js';
import controller from './smQualitativeAnalysis.controller';

let smQAComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smQAComponent;
