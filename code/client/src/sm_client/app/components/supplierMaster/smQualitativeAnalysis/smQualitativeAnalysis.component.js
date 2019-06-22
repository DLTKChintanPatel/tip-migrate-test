'use strict';
import template from './smQualitativeAnalysis.html!text';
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
